import type { ReactNode } from "react";
import C3mChongBamNuocKinhXe from "./3m-chong-bam-nuoc-kinh-xe";
import C70maiT05CamBienApSuatLop from "./70mai-t05-cam-bien-ap-suat-lop";
import CAreonKepCuaGioBulgaria from "./areon-kep-cua-gio-bulgaria";
import CAreonTinhDauTreoXe from "./areon-tinh-dau-treo-xe";
import CAutoguardBatPhuXe from "./autoguard-bat-phu-xe";
import CBaseusAtCarMayHutBuiCamTay from "./baseus-at-car-may-hut-bui-cam-tay";
import CBoGoiTuaDauLungBocDa from "./bo-goi-tua-dau-lung-boc-da";
import CBoKhanMicrofiberQuaTang from "./bo-khan-microfiber-qua-tang";
import CCeraglossWaxSapPhuBongBaoVeSonCarnauba from "./ceragloss-wax-sap-phu-bong-bao-ve-son-carnauba";
import CCrystal4kWaterproofCamera from "./crystal-4k-waterproof-camera";
import CDanPhimCachNhiet from "./dan-phim-cach-nhiet";
import CDanPpfNhapKhau from "./dan-ppf-nhap-khau";
import CDanhBongPhucHoiSon from "./danh-bong-phuc-hoi-son";
import CDetailingNoiThatCaoCap from "./detailing-noi-that-cao-cap";
import CEvCleanRefresh from "./ev-clean-refresh";
import CKhuMuiDietKhuanOzone from "./khu-mui-diet-khuan-ozone";
import CPhuCeramicCaoCap from "./phu-ceramic-cao-cap";
import CRuaXeDetailing from "./rua-xe-detailing";

// Rich products bodies, one component per record.
export const productsContent: Record<string, () => ReactNode> = {
  "3m-chong-bam-nuoc-kinh-xe": C3mChongBamNuocKinhXe,
  "70mai-t05-cam-bien-ap-suat-lop": C70maiT05CamBienApSuatLop,
  "areon-kep-cua-gio-bulgaria": CAreonKepCuaGioBulgaria,
  "areon-tinh-dau-treo-xe": CAreonTinhDauTreoXe,
  "autoguard-bat-phu-xe": CAutoguardBatPhuXe,
  "baseus-at-car-may-hut-bui-cam-tay": CBaseusAtCarMayHutBuiCamTay,
  "bo-goi-tua-dau-lung-boc-da": CBoGoiTuaDauLungBocDa,
  "bo-khan-microfiber-qua-tang": CBoKhanMicrofiberQuaTang,
  "ceragloss-wax-sap-phu-bong-bao-ve-son-carnauba": CCeraglossWaxSapPhuBongBaoVeSonCarnauba,
  "crystal-4k-waterproof-camera": CCrystal4kWaterproofCamera,
  "dan-phim-cach-nhiet": CDanPhimCachNhiet,
  "dan-ppf-nhap-khau": CDanPpfNhapKhau,
  "danh-bong-phuc-hoi-son": CDanhBongPhucHoiSon,
  "detailing-noi-that-cao-cap": CDetailingNoiThatCaoCap,
  "ev-clean-refresh": CEvCleanRefresh,
  "khu-mui-diet-khuan-ozone": CKhuMuiDietKhuanOzone,
  "phu-ceramic-cao-cap": CPhuCeramicCaoCap,
  "rua-xe-detailing": CRuaXeDetailing,
};
