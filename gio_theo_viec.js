/* Chọn giờ theo việc: tách từ bot xem ngày 1.34.0, chế độ Tiêu chuẩn (bot 1.35.0 giữ nguyên luật này). Bot đổi luật thì phải dựng lại tệp này.
   Nguồn: Từ kinh nghiệm và kiến thức riêng của Thầy; quẻ Lạc Việt theo Lạc Việt Độn Toán, Nguyễn Vũ Tuấn Anh (Thiên Sứ). */
var GioTheoViec = (function () {
var GTV = {
  v: ["cuoi_hoi","dong_tho","do_mai","sua_nha","nhap_trach","khai_truong","xuat_hanh","ky_ket","cau_tai","cho_vay","mua_ban","nham_chuc","thi_cu","an_tang","sua_mo","cung_te","chua_benh","gieo_trong","kien_tung","di_thuyen","tro_cua","dao_gieng","thua_ke","lam_ruou","dong_giuong","nhan_nguoi","dq_cau_tu","dq_sinh_con","dq_hoi_cho","dq_thuy_phap","dq_tai_nhanh","dq_chuyen_bep","chung"],
  con: {"dq_cau_tu":"cung_te","dq_sinh_con":"chua_benh","dq_hoi_cho":"khai_truong","dq_thuy_phap":"dao_gieng","dq_tai_nhanh":"cau_tai","dq_chuyen_bep":"sua_nha"},
  ten: {"cuoi_hoi":"cưới hỏi","dong_tho":"động thổ, xây nhà","do_mai":"đổ mái, cất nóc","sua_nha":"sửa nhà","nhap_trach":"nhập trạch","khai_truong":"khai trương","xuat_hanh":"xuất hành","ky_ket":"ký kết, giao dịch","cau_tai":"cầu tài, thu tiền","cho_vay":"cho vay, giải ngân","mua_ban":"mua bán nhà đất, xe","nham_chuc":"nhậm chức, công danh","thi_cu":"thi cử, nhập học","an_tang":"an táng","sua_mo":"sửa mộ, xây mộ","cung_te":"cúng tế, cầu phúc","chua_benh":"chữa bệnh","gieo_trong":"gieo trồng, chăn nuôi","kien_tung":"kiện tụng, tranh chấp","di_thuyen":"đi thuyền","tro_cua":"trổ cửa","dao_gieng":"đào giếng, thủy lợi","thua_ke":"chia tài sản","lam_ruou":"làm rượu, lò gốm","dong_giuong":"đóng giường","nhan_nguoi":"tuyển người","dq_cau_tu":"cầu tự","dq_sinh_con":"sinh con","dq_hoi_cho":"hội chợ, đấu giá","dq_thuy_phap":"thủy pháp","dq_tai_nhanh":"tài lộc nhanh","dq_chuyen_bep":"dời bếp","chung":"việc chung"},
  bo: {"cuoi_hoi":["Thương Tiểu Cát"]},
  mo: {"xuat_hanh":["Khai Xích Khẩu"],"khai_truong":["Khai Xích Khẩu"],"ky_ket":["Khai Xích Khẩu"],"dq_hoi_cho":["Khai Xích Khẩu"],"cau_tai":["Sinh Xích Khẩu"],"cung_te":["Khai Vô Vong"],"sua_nha":["Sinh Vô Vong"]},
  loai5: {"dq_chuyen_bep":["Sinh Vô Vong"]},   // v1.30.2 (Thầy chọn 26/12/2026): quẻ này chỉ cho sửa chữa nhà cửa, dời bếp gặp thì loại giờ
  sauLv: {"cuoi_hoi":["Thương Đại An","Kinh Tốc Hỷ"]},
  sauDao: {"dong_tho":["Câu Trận"],"do_mai":["Câu Trận"],"nhap_trach":["Chu Tước"],"khai_truong":["Chu Tước"],"xuat_hanh":["Câu Trận"],"an_tang":["Bạch Hổ","Câu Trận"],"sua_mo":["Bạch Hổ","Câu Trận"],"kien_tung":["Thiên Hình","Chu Tước","Huyền Vũ"],"dq_hoi_cho":["Chu Tước"],"dq_chuyen_bep":["Ngọc Đường"]},
  them: ["Ích_Gia Nhân","Tỷ_Tụy","Đỉnh_Hằng","Hằng_Đỉnh","Thăng_Hằng","Hằng_Thăng"],
  lv: {"Khai Đại An":[2,"4D 6D 11D 19D 21D 29D"],"Khai Tốc Hỷ":[2,"0D 6D 12D 19D 21D 29D"],"Khai Tiểu Cát":[2,"0D 5D 6D 8D 19D 21D 28D 29D 30D"],"Khai Lưu Niên":[1,"12D"],"Khai Xích Khẩu":[2,"5H 6H 7H 11D 18D 28H"],"Khai Vô Vong":[1,"8T 15H 26H 30T"],"Hưu Đại An":[1],"Hưu Tốc Hỷ":[0],"Hưu Tiểu Cát":[1],"Hưu Lưu Niên":[-2],"Hưu Xích Khẩu":[-1,"7T 25T"],"Hưu Vô Vong":[-2],"Sinh Đại An":[2,"4D 5D 11D 17D 28D"],"Sinh Tốc Hỷ":[0],"Sinh Tiểu Cát":[2,"0D 5D 8D 17D 28D 30D"],"Sinh Lưu Niên":[0,"7T"],"Sinh Xích Khẩu":[1,"7T 8H 30H"],"Sinh Vô Vong":[-1,"1K 2K 3H 31H"],"Thương Đại An":[1,"0T 1H 2D 3D 4D 11D 20D 31D"],"Thương Tốc Hỷ":[1,"12D"],"Thương Tiểu Cát":[1,"0K 5D 8D 28D 30D"],"Thương Lưu Niên":[-2],"Thương Xích Khẩu":[-1,"0K 7T"],"Thương Vô Vong":[-2,"1T 2T 3T 4T 31T"],"Đỗ Đại An":[2,"4D 5D 8H 11H 12D 28D 30H"],"Đỗ Tốc Hỷ":[2,"0D 5D 7D 11H 12D 28D"],"Đỗ Tiểu Cát":[2,"0D 5D 8D 11D 12D 28D 30D"],"Đỗ Lưu Niên":[-1,"7T 9T 10T 25T"],"Đỗ Xích Khẩu":[0,"7D 18D"],"Đỗ Vô Vong":[-2],"Cảnh Đại An":[2,"4D 5D 6D 7D 11H 28D"],"Cảnh Tốc Hỷ":[2,"0D 4D 6H 12D"],"Cảnh Tiểu Cát":[1,"0D 4D 5D 6H 8D 28D 30D"],"Cảnh Lưu Niên":[-1,"7T 10T 25T"],"Cảnh Xích Khẩu":[0],"Cảnh Vô Vong":[1,"11D"],"Tử Đại An":[-1,"5T 11K 28T"],"Tử Tốc Hỷ":[0],"Tử Tiểu Cát":[-1,"0K 8T 30T"],"Tử Lưu Niên":[-2],"Tử Xích Khẩu":[-1,"5T 7K 8K 9T 18T 28T 30K"],"Tử Vô Vong":[-1],"Kinh Đại An":[1,"1D 4H 11D"],"Kinh Tốc Hỷ":[1,"0T 12D"],"Kinh Tiểu Cát":[0,"0K"],"Kinh Lưu Niên":[-2],"Kinh Xích Khẩu":[-1,"7T 8D 30D"],"Kinh Vô Vong":[-2]},
  mh: {"Gia Nhân_Tiệm":[2,"0D 1H 3H 4H 5H 7H 8D 11D 12D 14D 15H 26H 28H 30D 31H"],"Tiệm_Gia Nhân":[2,"0D 1H 3H 4H 5H 7H 8D 11D 12D 14D 15H 26H 28H 30D 31H"],"Đại Hữu_Đỉnh":[2,"0H 1H 3H 4H 5H 6D 7H 8D 9D 11D 12D 13D 14D 15H 26H 28H 30D 31H"],"Đỉnh_Đại Hữu":[2,"0H 1H 3H 4H 5H 6D 7H 8D 9D 11D 12D 13D 14D 15H 26H 28H 30D 31H"],"Đại Hữu_Thuần Kiền":[2,"0D 1H 3H 4D 5H 7H 8D 9D 10H 11D 12D 15H 26H 28H 30D 31H"],"Thuần Kiền_Đại Hữu":[2,"0D 1H 3H 4D 5H 7H 8D 9D 10H 11D 12D 15H 26H 28H 30D 31H"],"Hàm_Tụy":[2,"0H 1D 4H 5D 6D 7H 8D 9D 10D 11D 12D 15H 16D 18T 26H 27D 28D 30D"],"Thái_Lâm":[2,"0D 4D 5D 6D 7H 8D 9D 11D 12D 13D 14D 15H 26H 28D 30D"],"Lâm_Thái":[2,"0D 4D 5D 6D 7H 8D 9D 11D 12D 13D 14D 15H 26H 28D 30D"],"Bí_Gia Nhân":[2,"1H 4H 5H 8D 15H 18T 26H 28H 30D"],"Gia Nhân_Ích":[2,"0H 1H 4H 5H 6D 8D 11D 12D 13D 14D 16D 27D 28H 30D"],"Thái_Nhu":[2,"7D 8D 12D 15H 18D 26H 30D"],"Thuần Kiền_Cấu":[2,"7H 16T 27T"],"Cấu_Thuần Kiền":[2,"7H 16T 27T"],"Sư_Thuần Khôn":[2,"4D 7D 15H 18T 26H"],"Thuần Khôn_Sư":[2,"4D 7D 15H 18T 26H"],"Trung Phu_Ích":[2,"0H 4D 5D 6D 9D 11D 12D 13D 14D 16D 27D 28D"],"Trung Phu_Lý":[2,"0H 15H 18T 26H"],"Lý_Trung Phu":[2,"15H 18T 26H"],"Thuần Kiền_Lý":[2,"12D 16T 27T"],"Lý_Thuần Kiền":[2,"12D 16T 27T"],"Sư_Giải":[2,"4D 5D 6D 9D 11D 13D 14D 15H 18D 26H 28D"],"Giải_Sư":[2,"4D 5D 6D 9D 11D 13D 14D 15H 18D 26H 28D"],"Thái_Thăng":[2,"0D 4D 5D 6D 8D 9D 11D 12D 13D 14D 15H 16D 26H 27D 28D 30D"],"Hoán_Quan":[2,"10H 14D 15H 18T 26H"],"Quan_Hoán":[2,"10H 14D 15H 18T 26H"],"Cách_Phong":[2,"1D 4D 5D 6D 10H 13D 14D 28D"],"Phong_Cách":[2,"1D 4D 5D 6D 10H 13D 14D 28D"],"Cách_Hàm":[2,"1D 5D 6D 10H 28D"],"Hàm_Cách":[2,"1D 5D 6D 10H 28D"],"Độn_Đồng Nhân":[2,"10H"],"Đại Hữu_Khuê":[2,"1H 3H 14D 31H"],"Đại Tráng_Hằng":[3,"4D 9D 16D 27D"],"Phong_Thuần Chấn":[2,"1H 3H 4D 12D 13D 14D 31H"],"Bí_Di":[3,"18T"],"Tụy_Tỷ":[2,"0D 5D 6D 8D 9D 11D 12D 15H 16D 18T 26H 27D 28D 30D"],"Dự_Tấn":[2,"0D 4H 5D 6D 8D 9D 28D 30D"],"Tấn_Dự":[2,"0D 4H 5D 6D 8D 9D 28D 30D"],"Tùy_Thuần Đoài":[2,"5D 7D 8D 9D 18T 28D 30D"],"Cấu_Đỉnh":[2,"14D 15H 26H"],"Đỉnh_Cấu":[2,"14D 15H 26H"],"Ích_Gia Nhân":[2,"0D 4D 6D 8D 11D 12D 13D 14D 16D 27D 30D"],"Tỷ_Tụy":[2,"0D 5D 6D 8D 9D 11D 12D 16D 18T 27D 28D 30D"],"Đỉnh_Hằng":[2,"0D 4D 6D 9D 11D 12D 16D 27D"],"Hằng_Đỉnh":[2,"0D 4D 6D 9D 11D 12D 16D 27D"],"Thăng_Hằng":[2,"0D 4D 6D 9D 11D 12D 16D 27D"],"Hằng_Thăng":[2,"0D 4D 6D 9D 11D 12D 16D 27D"]},
  dao: {"Thanh Long":[3,"6H 8D 30D"],"Minh Đường":[3,"6H 11H"],"Kim Quỹ":[2,"0H 15H 26H"],"Kim Đường":[3,"6H"],"Ngọc Đường":[3,"0H 3T 6H 7H 8D 11H 12D 13H 23T 30D 31K"],"Tư Mệnh":[3],"Thiên Hình":[-2,"18K"],"Chu Tước":[-2,"4K 5K 11D 18K 28K"],"Bạch Hổ":[-2,"13K 14K 15H 26H"],"Thiên Lao":[-1],"Huyền Vũ":[0,"13T 14T 18K"],"Câu Trận":[-2,"1K 2K 6K 13K 14K"]},
  qn: {"Dương QN":[3,"0D 4H 5H 8D 10D 11H 28H 30D"],"Âm QN":[3,"0D 4H 5H 8D 10D 11H 28H 30D"]}
};
function GTV_bang_(k) {
  var B = GTV._b || (GTV._b = {}); if (B[k]) return B[k];
  var o = {}, M = { H: 4, D: 3, T: -1, K: -2 };
  Object.keys(GTV[k]).forEach(function (t) { var x = GTV[k][t], v = {}; String(x[1] || '').split(' ').forEach(function (z) { if (z) v[GTV.v[parseInt(z, 10)]] = M[z.slice(-1)]; }); o[t] = { nen: x[0], v: v }; });
  return (B[k] = o);
}
function GTV_lvTen_(s) { return String(s || '').replace(' - ', ' '); }
function GTV_mhTen_(s) { return String(s || '').replace(' - ', '_'); }
function GTV_diem_(k, ten, viec) { var x = GTV_bang_(k)[ten]; return !x ? 0 : (viec in x.v ? x.v[viec] : x.nen); }
function GTV_co_(o, viec, ten) { var l = o[viec] || (GTV.con[viec] && o[GTV.con[viec]]) || []; return l.indexOf(ten) >= 0; }
function GTV_qua_(viec, lvdt, tot18) { var q = GTV_lvTen_(lvdt); return (!!tot18 && !GTV_co_(GTV.bo, viec, q)) || (GTV.mo[viec] || []).indexOf(q) >= 0; }
function GTV_tinh_(viec, h, gv) {
  var q = GTV_lvTen_(h.lvdt), ten = GTV.ten[viec] || '', ly = '';
  if (GTV_co_(GTV.sauDao, viec, h.hdName)) ly = 'giờ ' + h.hdName + ', kiêng ' + ten;
  else if (GTV_co_(GTV.sauLv, viec, q)) ly = 'giờ ' + h.lvdt + ', kém hợp ' + ten;
  return { sau: ly, k: [gv >= 5 && (GTV.loai5[viec] || []).indexOf(q) >= 0 ? -2 : GTV_diem_('lv', q, viec), h.quyNhan ? GTV_diem_('qn', String(h.quyNhan).trim(), viec) : 0, h.mai ? GTV_diem_('mh', GTV_mhTen_(h.maiHoa), viec) : 0,
    h.hdName === 'Tư Mệnh' ? (h.hd ? 3 : -1) : GTV_diem_('dao', h.hdName, viec)] };
}
function GTV_kieng_(viec, h, on) {
  var ly = [], ten = GTV.ten[viec] || 'việc này', K = function (k, t) { var x = GTV_bang_(k)[t]; return !!x && x.v[viec] === -2; };
  if (on('40') && K('mh', GTV_mhTen_(h.maiHoa))) ly.push('cặp ' + h.maiHoa + ' kiêng ' + ten);
  if (on('41') && (GTV_co_(GTV.sauDao, viec, h.hdName) || K('dao', h.hdName))) ly.push('giờ ' + h.hdName + ' kiêng ' + ten);
  if (on('42') && h.qn && K('qn', String(h.quyNhan).trim())) ly.push(h.quyNhan + ' kiêng ' + ten);
  return ly;
}
function GTV_tieuChuan_(viec, all, on, gv) {
  var tatHet = !on('39') && !on('40') && !on('42');
  all.forEach(function (h) {
    var k = GTV_tinh_(viec, h, gv).k, pp = [], ly = GTV_kieng_(viec, h, on);
    if (on('39') && !h.lv && k[0] < 0) ly.unshift('quẻ Lạc Việt xấu');
    if (on('39') && (h.lv || k[0] >= 3)) pp.push('Lạc Việt');
    if (on('40') && h.mai && k[2] > 0) pp.push('Mai Hoa');
    if (on('42') && h.qn) pp.push('Quý Nhân');
    if (gv >= 10 && on('39') && !h.lv && k[0] >= 3) h.lvs = true;                   // v1.34.0: quẻ Lạc Việt đúng việc có sao
    var sao = h.lv || h.lvs || (on('40') && h.mai) || (on('42') && h.qn);           // sao không tính Hoàng Đạo
    h.kieng = ly; h.pass = !h.fail.length && !ly.length && (tatHet || (pp.length > 0 && (!(gv >= 10) || !!sao)));
    if (h.pass && pp.length) h.pp = pp;
  });
}
function gio(viec, h) {                                          // h: giờ của web, đổi sang giờ của bot rồi xét
  var fail = [];
  if (h.isXungTuoi) fail.push('xung tuổi'); if (h.isXungNgay) fail.push('xung ngày');
  if (h.isSatChu) fail.push('Sát chủ'); if (h.isThoTu) fail.push('Thọ tử'); if (h.isThienCau) fail.push('Thiên Cẩu');
  var x = { fail: fail, lvdt: h.lvdt, maiHoa: h.maiHoa, quyNhan: h.quyNhan || '', hdName: h.hoangDaoName, lv: GTV_qua_(viec, h.lvdt, h.isLvdtGood), mai: !!h.isMaiHoaGood, hd: h.hoangDaoType === 'Hoàng Đạo' && !h.tuMenhDem, qn: !!h.quyNhan };
  GTV_tieuChuan_(viec, [x], function () { return true; }, 10);
  return x;
}
function xet(viec, h) {                                          // trả { dat, nho, loai, sau, lv, sao }; lv: ô Lạc Việt có sao; sao: số sao của giờ như bot
  var x = gio(viec, h), lv = !!(x.lv || x.lvs);
  return { dat: x.pass, nho: x.pp || [], loai: x.fail.concat(x.kieng), sau: x.pass && GTV_co_(GTV.sauLv, viec, GTV_lvTen_(x.lvdt)) ? 'kém hợp ' + GTV.ten[viec] : '', lv: lv, sao: (lv ? 1 : 0) + (x.mai ? 1 : 0) + (x.hd ? 1 : 0) + (x.qn ? 1 : 0) };
}
function saoLv(viec, h) { return viec ? xet(viec, h).lv : !!h.isLvdtGood; }   // chưa chọn việc thì sao như trước
return { xet: xet, saoLv: saoLv, viec: GTV.v.map(function (v) { return [v, GTV.ten[v]]; }) };
})();
