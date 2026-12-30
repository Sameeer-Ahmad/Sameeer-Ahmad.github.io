const file = "/Sameer-Ahmad-resume.pdf";

const downloadResume = () => {
  const opensInBrowser = navigator.pdfViewerEnabled;
  if (!opensInBrowser) return;

  const link = document.createElement("a");
  link.href = file;
  link.download = "Sameer-Ahmad-resume.pdf";
  link.click();
};

const ResumeLink = ({ className }) => (
  <a
    className={className}
    href={file}
    target="_blank"
    rel="noreferrer"
    onClick={downloadResume}
  >
    Resume
  </a>
);

export default ResumeLink;
