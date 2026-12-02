import type { ReactNode } from "react";
import C5SaiLamKhiRuaXe from "./5-sai-lam-khi-rua-xe";
import CBaoLauNenRuaXe1Lan from "./bao-lau-nen-rua-xe-1-lan";
import CCeramicVsPpfNenChonGiaiPhapNao from "./ceramic-vs-ppf-nen-chon-giai-phap-nao";
import CDanPhimCachNhietChonLoaiNao from "./dan-phim-cach-nhiet-chon-loai-nao";
import CDanhBongSonXeKhiNaoCan from "./danh-bong-son-xe-khi-nao-can";
import CDetailingNoiThatChuyenSau from "./detailing-noi-that-chuyen-sau";
import CPhuCeramicLaGiCoDangDauTu from "./phu-ceramic-la-gi-co-dang-dau-tu";
import CTangVeSinhNoiThatKhiDatGoiRuaXeDinhKy from "./tang-ve-sinh-noi-that-khi-dat-goi-rua-xe-dinh-ky";
import CUuDaiThang9Giam20PhuCeramic from "./uu-dai-thang-9-giam-20-phu-ceramic";
import CVeSinhKhoangMayDungCach from "./ve-sinh-khoang-may-dung-cach";

// Rich articles bodies, one component per record.
export const articlesContent: Record<string, () => ReactNode> = {
  "5-sai-lam-khi-rua-xe": C5SaiLamKhiRuaXe,
  "bao-lau-nen-rua-xe-1-lan": CBaoLauNenRuaXe1Lan,
  "ceramic-vs-ppf-nen-chon-giai-phap-nao": CCeramicVsPpfNenChonGiaiPhapNao,
  "dan-phim-cach-nhiet-chon-loai-nao": CDanPhimCachNhietChonLoaiNao,
  "danh-bong-son-xe-khi-nao-can": CDanhBongSonXeKhiNaoCan,
  "detailing-noi-that-chuyen-sau": CDetailingNoiThatChuyenSau,
  "phu-ceramic-la-gi-co-dang-dau-tu": CPhuCeramicLaGiCoDangDauTu,
  "tang-ve-sinh-noi-that-khi-dat-goi-rua-xe-dinh-ky": CTangVeSinhNoiThatKhiDatGoiRuaXeDinhKy,
  "uu-dai-thang-9-giam-20-phu-ceramic": CUuDaiThang9Giam20PhuCeramic,
  "ve-sinh-khoang-may-dung-cach": CVeSinhKhoangMayDungCach,
};
