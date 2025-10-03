export type TColumn = {
  [x: string]: {
    nama_variabel: string;
    nama_variabel_en: string;
    tipe: string;
    satuan?: string;
    angka_desimal_dibelakang_koma: number;
    unit_multiplier: number;
    unit_multiplier_desc?: string;
    unit_multiplier_desc_en: string;
    metadata_indikator: string;
    metadata_konsep_definisi: string;
    metadata_kegunaan: string;
    metadata_rumusan: string[];
    metadata_dihasilkan_oleh: [];
  };
};
