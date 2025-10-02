const downloadExcelLink =
  "https://www.bps.go.id/id/statistics-table/3/V1ZSbFRUY3lTbFpEYTNsVWNGcDZjek53YkhsNFFUMDkjMyMwMDAw/jumlah-penduduk--laju-pertumbuhan-penduduk--distribusi-persentase-penduduk--kepadatan-penduduk--rasio-jenis-kelamin-penduduk-menurut-provinsi.html?year=2024";
const DownloadExcelFile = () => {
  return (
    <div className="flex gap-4 flex-col">
      <p>
        If you do not have a BPS key, you can download the data in an Excel file
        using the download button and import the data using the file input.
      </p>
      <button
        className="rounded-full bg-indigo-400 py-2 px-4 cursor-pointer shadow-lg text-white font-semibold hover:bg-indigo-700 hover:shadow-xl"
        onClick={() => {
          window.open(downloadExcelLink, "_blank");
        }}
      >
        Download File Excel
      </button>
    </div>
  );
};

export default DownloadExcelFile;
