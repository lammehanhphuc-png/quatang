// Dữ liệu 3 khoá. Mỗi bài: [ảnh bìa, tên, thời lượng, file video]
const V1='',V2='';
const KHOA={
'cham-soc':{ten:'Chăm sóc sức khoẻ mỗi ngày',mo:'Chăm sóc từ mắt, cổ gáy, tim, lưng đến đôi chân cùng cô Nguyễn Thị Quốc Khánh. Cô chỉ cách hơ ngải, đắp thảo mộc, dùng Rượu Xoa Bóp cho đúng và kể chuyện 40 năm làm nghề.',bia:'k20',nguon:V1,nhom:[
['Chăm sóc mỗi ngày',[['k20','Chăm sóc mỗi ngày, cô hướng dẫn từng bước','6:42','TP'],['k22','Xịt và vỗ Rượu Xoa Bóp đúng cách','7:47','D3'],['k11','Sáng dậy cứng cổ gáy','4:31','D4A'],['k12','Chân lạnh khi trời rét','5:58','D4B'],['k15','Ngồi văn phòng mỏi cổ tay, đau lưng','4:14','D4C'],['k4','Mắt mờ, mỏi mắt: chăm sóc từng bước','3:51','D11'],['k17','Mắt, chân, cổ họng: xịt và vỗ thế nào','3:33','D3B'],['k23','Chủ động chăm sóc tim mỗi ngày','2:48','D5B']]],
['Ngải cứu và thảo mộc',[['k7','Điếu ngải cứu Diện Khánh Đường','8:38','D6A'],['k8','Hơ ngải cách da bao nhiêu?','5:57','D6B'],['k3','Tự cuốn điếu ngải từ năm 1989','2:41','D6C'],['k14','Cách dùng Hỗn Hợp Đắp Thảo Mộc','2:48','D7']]],
['Hiểu đúng về Rượu Xoa Bóp',[['k6','3 chỗ không được xịt','4:58','D5'],['k21','Mẹ bầu và em bé: lưu ý khi dùng','4:20','D5C'],['k18','Chai xịt hay chai có bã?','3:26','D2'],['k10','Pha Rượu Xoa Bóp từ hộp cốt','1:50','D10'],['k1','Khác chai ở nhà thuốc chỗ nào?','4:02','D1C'],['k16','Vì sao từ trẻ con đến người già dùng được?','4:01','D9'],['k9','Cây thuốc sạch ở châu Âu','3:53','D8']]],
['Chuyện nghề của cô',[['k5','40 năm làm nghề','7:16','D1'],['k2','7 năm làm ra chai Rượu đầu tiên','5:01','D1B'],['k19','Câu chuyện học viên cô nhớ mãi','5:58','D12']]]]},
'tu-massage':{ten:'Tự massage tại nhà',mo:'Bắt đầu từ đôi tay của mình và những thứ quen thuộc như gừng, dầu dừa, ngải cứu. Thầy Thuốc Tự Thân hướng dẫn từng bước, người mới cũng dễ làm theo.',bia:'t24',nguon:V2,nhom:[
['Đánh thức khả năng tự chăm sóc cơ thể',[['t1','Học cách làm thầy thuốc của chính mình','4:04','01_thay-thuoc-tu-than_xong'],['t13','Sự cố giữa bão tuyết Himalaya','4:58','03_gach-mat-himalaya_xong'],['t22','Quay cổ tay tại chỗ','9:41','09_quay-co-tay_xong'],['t17','Chăm sóc tai mũi họng bằng 1 động tác','6:57','07_massage-tai-co_xong']]],
['Tự chăm sóc sức khoẻ tại nhà mỗi ngày',[['t2','Hơ ngải cứu ở rốn','11:12','10_ho-ngai-cuu-ron_xong'],['t4','Một chai dầu dừa lô hội, cả nhà dùng được','8:17','11_dau-dua-lo-hoi_xong'],['t5','Gừng nướng muối buổi tối','12:27','12_gung-nuong-muoi_xong']]]]},
'bai-han':{ten:'Bài Hàn cho phụ nữ',mo:'Tay chân hay lạnh, bụng lạnh, hết cảm rồi mà người vẫn nặng nề. Cô Nguyễn Ngọc Anh giúp chị em hiểu cơ thể mình và biết cách giữ ấm mỗi ngày.',bia:'h8',nhom:[
['Bài Hàn cho phụ nữ',[['h8','Lạnh tay chân, lạnh bụng: 8 dấu hiệu hàn thấp cần chú ý'],['h1','Hết cảm lạnh sao người vẫn nặng nề?'],['h2','Chăm da từ bên trong'],['h3','Hơ ngải cứu ở rốn'],['h4','Hơ ngải cứu tại nhà: 5 lưu ý'],['h5','4 dụng cụ dành cho phụ nữ'],['h6','Mỡ lợn: tốt hay xấu?'],['h7','Trượt nhẹ gãy xương sườn: đừng bỏ qua loãng xương']]]]}};
// Mã video YouTube của từng bài (phần sau youtu.be/). Thêm bài mới: 'mã bài':'mã video'
const MA_YT={k20:'NmphlqJ6e3k',k22:'XbbIH6oV3fc',k11:'T2eTFZH__Ug',k12:'wFQQFN-rnhw',k15:'ObYWC9bbPFc',k4:'mxsJSU6T8Io',k17:'JMqSXI8-8f8',k23:'ojLjFQcyjWY',
k7:'bKMZ2MAf7Xo',k8:'S6l7dvpbgxs',k3:'q0ryQVj5Bn0',k14:'Px9eYrxfg-I',
k6:'Jpws9On8f_o',k21:'j_sfJsmLqWs',k18:'-5NZifn03gU',k10:'Metv4h2sprQ',k1:'B3CwPV5Wnp4',k16:'7zmXUPx7qgQ',k9:'wPeFcteT7IE',
k5:'_RtJ87n4n8M',k2:'P0GY5Dia6yg',k19:'UuXzSMIgZqM',
t1:'fhji1gc9UzY',t13:'yfD_ICe9NPw',t22:'wzY8Avf989s',t17:'k4OZkOcWn8M',t2:'JPtcTh3Hcew',t4:'8GsxlMvyPHE',t5:'-t3YbqeQ-CY'};
// Lịch Zoom. Sửa giờ, thêm link ở đây là cả hai trang đổi theo. link để trống thì không hiện nút.
const LICH=[
{khoa:'cham-soc',hinh:'zoom-khanh.webp',ngay:'Chủ nhật hằng tuần',gio:'20h',buoi:'tối',ten:'Đồng hành hỏi đáp cùng cô Khánh',ai:'Lương dược Nguyễn Thị Quốc Khánh trả lời câu hỏi của các bạn.',phong:'738 1656 9136',mk:'0209',o:'',nut:'Vào phòng Zoom',link:'https://zoom.us/j/73816569136',lai:'Xem lại trên Fanpage cô Khánh',linkLai:'https://www.facebook.com/Luongduoc.QuocKhanh'},
{khoa:'bai-han',ngay:'Thứ Tư hằng tuần',gio:'12h',buoi:'trưa',ten:'Đồng hành hỏi đáp cùng cô Ngọc Anh',ai:'Cô Nguyễn Ngọc Anh trò chuyện và giải đáp cho chị em.',o:'Trên Fanpage của cô',nut:'Vào Fanpage cô Ngọc Anh',link:'https://www.facebook.com/NgocAnhBeauty.iNaDo/'},
{khoa:'tu-massage',ngay:'Mỗi ngày',gio:'5h',buoi:'sáng',ten:'Zoom Chào buổi sáng',ai:'Dậy sớm một chút, cùng nhau bắt đầu ngày mới.',phong:'9938 668 714',mk:'365',o:'',nut:'Vào phòng Zoom',link:'https://zoom.us/j/9938668714?pwd=zIxIaeFCAUndDTdSuQUYr4Qs2EAg4u.1',lai:'Xem lại trên kênh YouTube',linkLai:'https://www.youtube.com/channel/UCsKhT4nLBj3U02QS2pRKmwQ'}];
// Khung gửi câu hỏi dưới video. link = địa chỉ web app của bảng câu hỏi (bang-cau-hoi/Code.gs); để trống thì khung chưa hiện trên mạng.
const HOTLINE={so:'0938668714',dep:'0938 668 714'};
const NGOC_ANH={ten:'cô Ngọc Anh',luc:'Cô giải đáp trên Fanpage, 12h trưa thứ Tư hằng tuần.',moi:'Mời bạn vào Fanpage cô Ngọc Anh lúc 12h trưa thứ Tư để nghe cô giải đáp.',link:'https://script.google.com/macros/s/AKfycbykzVl2p2Gi35YmhQJ1JNw_KbTTG2GkEX--nWgWwrnQeDRmcZwecMMlqe39n2f49zvRCQ/exec'};
const HOI={'cham-soc':{ten:'Bác Khánh',luc:'Bác giải đáp trên Zoom, 20h Chủ nhật hằng tuần.',moi:'Mời bạn vào Zoom lúc 20h Chủ nhật để nghe Bác Khánh giải đáp.',link:'https://script.google.com/macros/s/AKfycbyou3D7okngGyybJ0Fi1bePQeFCEc6NhPtyhUum6rx_-xWTOcnlG9mEsWb7Lc9qgtnY/exec'},'tu-massage':NGOC_ANH,'bai-han':NGOC_ANH};
// Khoá nào có ít nhất một mã YouTube thì tự mở trên trang chủ, chưa có thì hiện 'Sắp ra mắt'
const daMo=k=>KHOA[k].nhom.some(n=>n[1].some(b=>MA_YT[b[0]]));
// Tiến độ lưu trên máy người xem. ?mau=1 hiện tiến độ mẫu để chụp ảnh, không lưu.
const MAU=new URLSearchParams(location.search).has('mau');
const daXem=k=>{if(MAU)return new Set(k=='cham-soc'?['k20','k22']:[]);try{return new Set(JSON.parse(localStorage['qua-'+k]||'[]'))}catch{return new Set}};
const luuXem=(k,s)=>{if(!MAU)try{localStorage['qua-'+k]=JSON.stringify([...s])}catch{}};
const soBai=k=>KHOA[k].nhom.reduce((a,n)=>a+n[1].length,0);
const tuyet=(el,n,h,tranh)=>{let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;el.innerHTML=Array.from({length:n},()=>[R()*1440,R()*h,1.5+R()*3,.2+R()*.4]).filter(([x,y])=>!tranh(x,y)).map(([x,y,r,o])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>`).join('')};
// Hình vẽ dùng chung: cây thông phủ tuyết, cành thông ở góc
const cay=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-130C14-96 26-84 40-74 30-72 24-72 20-72 34-46 46-38 62-28 48-26 38-26 32-28 46-4 60 6 80 14H-80C-60 6-46-4-32-28-38-26-48-26-62-28-46-38-34-46-20-72-24-72-30-72-40-74-26-84-14-96 0-130z" fill="#1b6a50"/><path d="M0-130C14-96 26-84 40-74 30-72 24-72 20-72 34-46 46-38 62-28 48-26 38-26 32-28 46-4 60 6 80 14H10z" fill="#12513F"/><g fill="#fff"><path d="M0-130C10-106 18-96 28-84 18-92 12-84 4-92-4-82-12-92-28-84-18-96-10-106 0-130z"/></g><path d="M0-148l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#F4D68C"/></g>`;
const canh=(()=>{const n=(x,y,g,l)=>{let s=`<g transform="translate(${x} ${y}) rotate(${g})"><path d="M0 0H${l}" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/>`;for(let i=4;i<l;i+=5){const d=30*(1-i/l*.55);s+=`<path d="M${i} 0l${d*.75} ${-d}M${i} 0l${d*.75} ${d}" stroke="${i%2?'#1f7a5b':'#135a43'}" stroke-width="3" stroke-linecap="round"/>`}return s+'</g>'};return n(-10,20,8,190)+n(-10,0,38,170)+n(10,-10,68,150)+[[66,40,12],[88,56,10],[62,66,11]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d31d36"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.28}" fill="#fff" opacity=".8"/>`).join('')})();
// Sản phẩm dưới khung video: [ảnh, tên, dòng nhỏ, link Shopee]. Chưa có link Shopee thì nút chuyển thành gọi hotline.
const SAN_PHAM=[
['sp-ruou','Rượu Xoa Bóp Diện Khánh Đường','Chai 300ml và 500ml','https://s.shopee.vn/3B8fkhSZUM'],
['sp-dau','Dầu dừa lô hội','Chai 100ml','https://s.shopee.vn/30pFYOTCpL'],
['sp-ngai','Ngải tự nhiên','Nhang ngải cứu Diện Khánh Đường','https://s.shopee.vn/4fxTXSMrRh'],
['sp-ong','Ống tự hơ ngải bằng tre','','https://s.shopee.vn/8VAC6r8Jl7'],
['sp-xuongkhop','Hỗ Trợ Xương Khớp','Hũ 250g','']];
