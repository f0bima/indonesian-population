import Button from "./Button";

const downloadExcelLink =
  "https://www.bps.go.id/id/statistics-table/3/V1ZSbFRUY3lTbFpEYTNsVWNGcDZjek53YkhsNFFUMDkjMyMwMDAw/jumlah-penduduk--laju-pertumbuhan-penduduk--distribusi-persentase-penduduk--kepadatan-penduduk--rasio-jenis-kelamin-penduduk-menurut-provinsi.html?year=2024";
const DownloadExcelFile = () => {
  return (
    <div className="flex gap-4 flex-col border-b border-gray-200 py-4">
      <h2>Using Excel File</h2>
      <p className="text-black/80">
        If you don't have a BPS API key, you can download the data as an Excel
        file using the download button and import it using the file input.
      </p>
      <Button
        className="bg-indigo-400 text-white hover:bg-indigo-700"
        onClick={() => {
          window.open(downloadExcelLink, "_blank");
        }}
      >
        Download File Excel
      </Button>
    </div>
  );
};

export default DownloadExcelFile;
