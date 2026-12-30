import { useEffect, useRef, useState } from "react";
import { createLayout, pages, startDraft } from "../../../data/builderDemo";
import { demoHeading } from "../../../styles";
import WindowBar from "../WindowBar";
import AddLayout from "./AddLayout";
import { fieldLabel, solidButton, textField } from "./builderStyles";
import Crumb from "./Crumb";
import DesignPanel from "./DesignPanel";
import DeviceSwitch from "./DeviceSwitch";
import HeroPanel from "./HeroPanel";
import LayoutForm from "./LayoutForm";
import LinkList from "./LinkList";
import PageList from "./PageList";
import PagePanel from "./PagePanel";
import StorePreview from "./StorePreview";
import ThemePanel from "./ThemePanel";
import TimelineForm from "./TimelineForm";

const panels = ["Theme", "Design", "Layout"];

const phoneFrame = "w-[322px] max-w-full text-[13.5px] [scrollbar-width:none]";
const frames = {
  desktop: "w-full rounded-lg text-[min(15px,1.75cqw)]",
  mobile: `${phoneFrame} rounded-2xl`,
  android: `${phoneFrame} rounded-card border-[9px] border-ink`,
  ios: `${phoneFrame} rounded-[44px] border-[9px] border-ink`,
};

const BuilderDemo = () => {
  const [draft, setDraft] = useState(startDraft);
  const [live, setLive] = useState(startDraft);
  const [panel, setPanel] = useState("Layout");
  const [view, setView] = useState("page");
  const [device, setDevice] = useState(
    window.innerWidth > 700 ? "desktop" : "mobile",
  );
  const [pageId, setPageId] = useState("home");
  const [isScheduled, setIsScheduled] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [openTabId, setOpenTabId] = useState(1);
  const screen = useRef();

  const { heroTabs, navigation, footer } = draft;
  const page = pages.find(({ id }) => id === pageId);
  const { timeline } = draft.pages[pageId];
  const { layouts } = isScheduled ? timeline : draft.pages[pageId];
  const editedLayout =
    view === "layout" && layouts.find((layout) => layout.id === selectedId);
  const isPublished = draft === live;

  useEffect(() => {
    const part = screen.current.querySelector(`[data-layout="${selectedId}"]`);
    if (!part) return;
    const { scrollTop, clientHeight } = screen.current;
    const isVisible =
      part.offsetTop >= scrollTop &&
      part.offsetTop + part.offsetHeight <= scrollTop + clientHeight;
    if (isVisible) return;
    screen.current.scrollTo({ top: part.offsetTop - 40, behavior: "smooth" });
  }, [selectedId]);

  useEffect(() => {
    screen.current.scrollTop = 0;
  }, [pageId, isScheduled]);

  const changeDraft = (values) => setDraft({ ...draft, ...values });

  const changePage = (values) =>
    changeDraft({
      pages: {
        ...draft.pages,
        [pageId]: { ...draft.pages[pageId], ...values },
      },
    });

  const changeLayouts = (nextLayouts) =>
    changePage(
      isScheduled
        ? { timeline: { ...timeline, layouts: nextLayouts } }
        : { layouts: nextLayouts },
    );

  const changeLayout = (values) =>
    changeLayouts(
      layouts.map((layout) =>
        layout === editedLayout ? { ...layout, ...values } : layout,
      ),
    );

  const addLayout = (type) => {
    const id = Math.max(0, ...layouts.map((layout) => layout.id)) + 1;
    changeLayouts([...layouts, createLayout(type, id)]);
    setIsAdding(false);
    select(id);
  };

  const select = (id) => {
    setPanel("Layout");
    setSelectedId(id);
    setView(["navigation", "footer"].includes(id) ? id : "layout");
  };

  const openPage = (id) => {
    setPageId(id);
    setIsScheduled(false);
    setSelectedId(null);
    setView("page");
  };

  const createTimeline = (dates) => {
    changePage({ timeline: { ...dates, layouts } });
    setIsScheduled(true);
    setView("page");
  };

  const deleteTimeline = () => {
    changePage({ timeline: null });
    setIsScheduled(false);
  };

  const showPanel = (name) => {
    setPanel(name);
    setView("page");
  };

  const openHeroTab = (id) => {
    setOpenTabId(id);
    setSelectedId(layouts.find(({ type }) => type === "Hero Banner").id);
  };

  const showPageList = () => setView("pages");
  const showPage = () => setView("page");

  const layoutViews = {
    pages: (
      <PageList
        onOpen={(id) =>
          pages.some((other) => other.id === id) ? openPage(id) : select(id)
        }
      />
    ),
    page: (
      <>
        <Crumb onClick={showPageList}>All pages</Crumb>
        <p className={`${demoHeading} mb-3`}>{page.name} page</p>
        <PagePanel
          layouts={layouts}
          timeline={timeline}
          isScheduled={isScheduled}
          device={device}
          selectedId={selectedId}
          onSchedule={setIsScheduled}
          onNewTimeline={() => setView("timeline")}
          onDeleteTimeline={deleteTimeline}
          onAdd={() => setIsAdding(true)}
          onEdit={select}
          onChange={changeLayouts}
        />
      </>
    ),
    timeline: (
      <>
        <Crumb autoFocus onClick={showPage}>
          {page.name} page
        </Crumb>
        <TimelineForm pageName={page.name} onCreate={createTimeline} />
      </>
    ),
    layout: editedLayout && (
      <>
        <Crumb autoFocus onClick={showPage}>
          {page.name} page
        </Crumb>
        {editedLayout.type === "Hero Banner" ? (
          <HeroPanel
            tabs={heroTabs}
            openTabId={openTabId}
            device={device}
            onDevice={setDevice}
            onOpenTab={setOpenTabId}
            onChange={(tabs) => changeDraft({ heroTabs: tabs })}
          />
        ) : (
          <LayoutForm
            layout={editedLayout}
            onChange={changeLayout}
            onDone={showPage}
          />
        )}
      </>
    ),
    navigation: (
      <>
        <Crumb autoFocus onClick={showPageList}>
          All pages
        </Crumb>
        <p className={demoHeading}>Navigation</p>
        <LinkList
          title="Menu"
          links={navigation}
          onChange={(links) => changeDraft({ navigation: links })}
        />
      </>
    ),
    footer: (
      <>
        <Crumb autoFocus onClick={showPageList}>
          All pages
        </Crumb>
        <p className={`${demoHeading} mb-3`}>Footer</p>
        <label className={fieldLabel}>
          Text
          <textarea
            className={`${textField} mb-2 resize-none py-2.5 leading-[1.4]`}
            rows="3"
            maxLength="90"
            value={footer.text}
            onChange={(event) =>
              changeDraft({ footer: { ...footer, text: event.target.value } })
            }
          />
        </label>
        <LinkList
          title="Links"
          links={footer.links}
          onChange={(links) => changeDraft({ footer: { ...footer, links } })}
        />
      </>
    ),
  };

  return (
    <div
      className="relative overflow-hidden rounded-[18px] border border-[#dededb] bg-white"
      role="group"
      aria-label="Demo of a website builder"
    >
      <WindowBar
        title="Website Customisation"
        hint="Demo, open any page and change it"
      />
      <div className="grid grid-cols-1 xl:h-[680px] xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="flex min-h-[420px] flex-col xl:min-h-0 xl:border-r xl:border-line">
          <div
            className="flex h-[58px] flex-none gap-1 border-b border-line px-3"
            role="group"
            aria-label="Builder panels"
          >
            {panels.map((name) => (
              <button
                key={name}
                type="button"
                className="-mb-px border-b-[3px] border-transparent px-3 pt-[3px] font-semibold text-soft hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
                aria-pressed={panel === name}
                onClick={() => showPanel(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto px-4 pb-5 pt-3.5">
            {panel === "Theme" && (
              <ThemePanel
                draft={draft}
                liveThemeName={live.themeName}
                onUseTheme={(themeName, design) =>
                  changeDraft({ themeName, design })
                }
              />
            )}
            {panel === "Design" && (
              <DesignPanel
                design={draft.design}
                onChange={(values) =>
                  changeDraft({ design: { ...draft.design, ...values } })
                }
              />
            )}
            {panel === "Layout" && layoutViews[view]}
          </div>
        </div>
        <div className="-order-1 flex flex-col border-b border-line xl:order-none xl:border-b-0">
          <div className="flex flex-none flex-wrap items-center justify-between gap-2.5 border-b border-line px-3.5 py-3 md:h-[58px] md:flex-nowrap md:gap-4 md:px-4 md:py-0">
            <DeviceSwitch
              label="Preview device"
              device={device}
              onChange={setDevice}
            />
            <p
              className={`order-1 flex w-full items-center gap-[9px] text-sm leading-tight text-soft before:size-2 before:flex-none before:rounded-full md:order-none md:ml-auto md:w-auto ${isPublished ? "before:bg-[#2f8a50]" : "before:bg-[#d99a06]"}`}
              aria-live="polite"
            >
              {isPublished
                ? "Your store shows the latest changes"
                : "Your draft has unpublished changes"}
            </p>
            <button
              type="button"
              className={`${solidButton} ml-auto md:ml-0 md:min-h-10`}
              disabled={isPublished}
              onClick={() => setLive(draft)}
            >
              Publish
            </button>
          </div>
          <div className="grid flex-1 grid-cols-1 justify-items-center bg-[#e9e9e6] p-3 [container-type:inline-size] md:p-4">
            <div
              className={`relative h-[440px] overflow-y-auto overflow-x-hidden bg-white shadow-[0_6px_22px_rgb(0_0_0/0.1)] md:h-[588px] ${frames[device]}`}
              ref={screen}
            >
              <StorePreview
                draft={draft}
                layouts={layouts}
                device={device}
                openTabId={openTabId}
                selectedId={selectedId}
                onOpenTab={openHeroTab}
                onSelect={select}
              />
            </div>
          </div>
        </div>
      </div>
      {isAdding && (
        <AddLayout
          draft={draft}
          page={page}
          layouts={layouts}
          onAdd={addLayout}
          onClose={() => setIsAdding(false)}
        />
      )}
    </div>
  );
};

export default BuilderDemo;
