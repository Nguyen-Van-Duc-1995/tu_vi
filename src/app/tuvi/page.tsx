import type { Metadata } from "next";
import Link from "next/link";
import styles from "./tuvi.module.css";

const url = "https://tuvi.softsama.com/tuvi";

export const metadata: Metadata = {
  title: "Tử Vi Đẩu Số là gì? 12 cung, 14 chính tinh và cách đọc lá số | Tử Vi Tân Luận",
  description:
    "Tìm hiểu Tử Vi Đẩu Số từ cơ bản: nguồn gốc, 12 cung, 14 chính tinh, Tứ Hóa, Tam hợp - Xung chiếu, Đại vận và cách đọc lá số dành cho người mới.",
  keywords: [
    "tử vi",
    "tử vi đẩu số",
    "tử vi tân luận",
    "lá số tử vi",
    "12 cung tử vi",
    "14 chính tinh",
    "cách xem tử vi",
    "tam hợp xung chiếu",
  ],
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    locale: "vi_VN",
    url,
    siteName: "Tử Vi Tân Luận",
    title: "Tử Vi Đẩu Số: hiểu lá số trước khi luận giải",
    description:
      "Một cẩm nang nhập môn Tử Vi: từ 12 cung, 14 chính tinh đến Tam hợp, Tứ Hóa và vận hạn.",
  },
  robots: { index: true, follow: true },
};

const twelvePalaces = [
  { name: "Mệnh", description: "Cách nhìn truyền thống về bản thân, khí chất và khuynh hướng cá nhân." },
  { name: "Phụ Mẫu", description: "Quan hệ với cha mẹ và bối cảnh gia đình thời kỳ đầu." },
  { name: "Phúc Đức", description: "Nền tảng tinh thần, dòng họ và những giá trị nâng đỡ." },
  { name: "Điền Trạch", description: "Nhà cửa, chỗ ở và môi trường sinh hoạt." },
  { name: "Quan Lộc", description: "Công việc, nghề nghiệp và vai trò trong xã hội." },
  { name: "Nô Bộc", description: "Bạn bè, cộng sự và các quan hệ hỗ trợ." },
  { name: "Thiên Di", description: "Hoàn cảnh bên ngoài, giao tiếp và sự dịch chuyển." },
  { name: "Tật Ách", description: "Sức khỏe và những chủ đề cần lưu tâm theo hệ biểu tượng." },
  { name: "Tài Bạch", description: "Cách tiếp cận nguồn lực, thu nhập và quản lý tài chính." },
  { name: "Tử Tức", description: "Mối quan hệ với con cái và thế hệ tiếp nối." },
  { name: "Phu Thê", description: "Hôn nhân, quan hệ gắn bó và sự đồng hành." },
  { name: "Huynh Đệ", description: "Anh chị em và các mối quan hệ gần gũi." },
] as const;

const starsTuVi = ["Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh"];
const starsThienPhu = ["Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân"];

const chartPositions = [
  { branch: "Tỵ", row: 1, col: 1, element: "hoa" },
  { branch: "Ngọ", row: 1, col: 2, element: "hoa" },
  { branch: "Mùi", row: 1, col: 3, element: "tho" },
  { branch: "Thân", row: 1, col: 4, element: "kim" },
  { branch: "Thìn", row: 2, col: 1, element: "tho" },
  { branch: "Dậu", row: 2, col: 4, element: "kim" },
  { branch: "Mão", row: 3, col: 1, element: "moc" },
  { branch: "Tuất", row: 3, col: 4, element: "tho" },
  { branch: "Dần", row: 4, col: 1, element: "moc" },
  { branch: "Sửu", row: 4, col: 2, element: "tho" },
  { branch: "Tý", row: 4, col: 3, element: "thuy" },
  { branch: "Hợi", row: 4, col: 4, element: "thuy" },
] as const;

const readingSteps = [
  { step: "01", title: "Kiểm tra dữ liệu sinh", body: "Xác nhận ngày tháng, năm, giờ sinh, loại lịch và tháng nhuận nếu có. Sai một giờ địa chi có thể làm lá số thay đổi đáng kể." },
  { step: "02", title: "Nhìn Mệnh và Thân", body: "Đọc cung Mệnh để thấy chủ đề cá nhân, sau đó đối chiếu cung Thân để có thêm một lớp nhìn về quá trình sống." },
  { step: "03", title: "Đọc theo nhóm cung", body: "Kết hợp chính cung với hai cung Tam hợp và cung Xung chiếu. Tránh kết luận chỉ vì một sao tốt hoặc xấu." },
  { step: "04", title: "Xem chính tinh, phụ tinh và Tứ Hóa", body: "Xem tổng thể các tổ hợp sao, vị trí Miếu – Vượng – Đắc – Bình – Hãm và hoàn cảnh của từng cung." },
  { step: "05", title: "Đặt lá số trong từng giai đoạn", body: "Phân biệt thông tin gốc với Đại vận, Tiểu vận và các sao lưu của năm đang xem; không biến những biểu tượng thành lời khẳng định chắc chắn." },
] as const;

const faqs = [
  {
    question: "Tử Vi Đẩu Số khác gì với tử vi 12 con giáp?",
    answer:
      "Tử Vi Đẩu Số dùng đầy đủ giờ, ngày, tháng, năm sinh và quy tắc an sao trên địa bàn 12 cung. Nội dung tử vi 12 con giáp thường chỉ khái quát theo năm sinh nên không phải cùng một cách lập lá số.",
  },
  {
    question: "Có cần biết giờ sinh chính xác không?",
    answer:
      "Có. Giờ sinh tham gia vào việc xác định vị trí Mệnh, Thân và nhiều quy tắc an sao. Nếu không chắc giờ sinh, nên ghi rõ giới hạn này thay vì xem một lá số là kết quả duy nhất.",
  },
  {
    question: "Đại vận và Tiểu vận khác nhau ở đâu?",
    answer:
      "Theo cách trình bày thường gặp, Đại vận biểu thị chặng khoảng mười năm; Tiểu vận xét từng năm. Khi luận giải, hai lớp này được đặt trong tương quan với bố cục gốc của lá số.",
  },
  {
    question: "Tử Vi có dự đoán chính xác tương lai không?",
    answer:
      "Chưa có bằng chứng khoa học đáng tin cậy chứng minh hệ thống chiêm đoán này dự đoán chính xác số phận. Có thể tìm hiểu Tử Vi như một truyền thống văn hóa và công cụ suy ngẫm, không nên dùng thay thế dữ liệu thực tế hoặc lời khuyên chuyên môn.",
  },
] as const;

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Tử Vi Đẩu Số là gì? Hướng dẫn nhập môn từ 12 cung đến vận hạn",
  description:
    "Bài viết nhập môn Tử Vi Đẩu Số: lịch sử, 12 cung, 14 chính tinh, Tam hợp - Xung chiếu, Tứ Hóa và cách đọc lá số.",
  inLanguage: "vi-VN",
  mainEntityOfPage: url,
  author: { "@type": "Organization", name: "Tử Vi Tân Luận" },
  publisher: { "@type": "Organization", name: "Tử Vi Tân Luận", url: "https://tuvi.softsama.com" },
};

export default function TuViArticlePage() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className={styles.shell}>
        <nav className={styles.topbar} aria-label="Điều hướng chính">
          <Link className={styles.brand} href="/">
            <span className={styles.brandMark} aria-hidden="true">☯</span>
            <span><strong>TỬ VI TÂN LUẬN</strong><small>tuvi.softsama.com</small></span>
          </Link>
          <div className={styles.topLinks}>
            <a href="#noi-dung">Nội dung</a>
            <Link className={styles.navButton} href="/">Lập lá số <span aria-hidden="true">↗</span></Link>
          </div>
        </nav>

        <header className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.kicker}><span aria-hidden="true">✦</span> KIẾN THỨC CƠ BẢN · TỬ VI ĐẨU SỐ</p>
            <h1>Tử Vi Đẩu Số: <em>hiểu lá số</em> trước khi luận giải</h1>
            <p className={styles.lead}>
              Từ mười hai cung, mười bốn chính tinh đến Tam hợp – Xung chiếu và vận hạn:
              một lối vào có hệ thống cho người mới tìm hiểu Tử Vi.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#tu-vi-la-gi">Bắt đầu tìm hiểu <span aria-hidden="true">↓</span></a>
              <Link className={styles.secondaryButton} href="/">Mở công cụ lập lá số <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.heroFacts}>
              <span><b>12</b> cung</span><span><b>14</b> chính tinh</span><span><b>3</b> tầng vận hạn</span>
            </div>
          </div>
          <div className={styles.heroVisual} aria-label="Minh họa địa bàn Tử Vi gồm mười hai địa chi">
            <div className={styles.visualTopline}><span>ĐỊA BÀN</span><span>紫微斗數</span></div>
            <div className={styles.miniChart}>
              {chartPositions.map((item) => (
                <div
                  key={item.branch}
                  className={`${styles.miniCell} ${styles[`element_${item.element}`]}`}
                  style={{ gridRow: item.row, gridColumn: item.col }}
                >
                  {item.branch}
                </div>
              ))}
              <div className={styles.miniCenter}>
                <span className={styles.yinYang} aria-hidden="true">☯</span>
                <b>TỬ VI ĐẨU SỐ</b>
                <small>Âm dương · Ngũ hành</small>
              </div>
            </div>
            <p className={styles.visualCaption}>Mô phỏng cách bố trí địa chi cố định, không phải lá số cá nhân.</p>
          </div>
        </header>

        <div className={styles.contentLayout} id="noi-dung">
          <aside className={styles.sidebar} aria-label="Mục lục bài viết">
            <div className={styles.toc}>
              <p className={styles.tocTitle}>TRONG BÀI VIẾT</p>
              <a href="#tu-vi-la-gi">01 · Tử Vi là gì?</a>
              <a href="#nguon-goc">02 · Nguồn gốc</a>
              <a href="#la-so">03 · Cấu trúc lá số</a>
              <a href="#muoi-hai-cung">04 · Mười hai cung</a>
              <a href="#chinh-tinh">05 · Mười bốn chính tinh</a>
              <a href="#tam-hop">06 · Tam hợp và Tứ Hóa</a>
              <a href="#van-han">07 · Đại vận, Tiểu vận</a>
              <a href="#cach-doc">08 · Cách đọc cho người mới</a>
              <a href="#tan-luan">09 · Hướng tiếp cận Tân Luận</a>
              <a href="#hoi-dap">10 · Câu hỏi thường gặp</a>
            </div>
            <div className={styles.sidebarNote}>
              <span aria-hidden="true">✧</span>
              <b>Đọc để hiểu, không đọc để sợ.</b>
              <p>Lá số là một hệ biểu tượng truyền thống, không phải một phán quyết về cuộc đời.</p>
            </div>
          </aside>

          <article className={styles.article}>
            <section id="tu-vi-la-gi" className={styles.section}>
              <p className={styles.sectionIndex}>01 / KHÁI NIỆM</p>
              <h2>Tử Vi Đẩu Số là gì?</h2>
              <p>
                <strong>Tử Vi Đẩu Số</strong> (紫微斗數) là một hệ thống thuật số truyền thống Đông Á.
                Người xưa dùng các dữ liệu sinh — năm, tháng, ngày và giờ — để lập một sơ đồ gồm
                mười hai cung và an những sao mang ý nghĩa biểu tượng lên từng cung. Từ cấu trúc
                này, các trường phái phát triển những quy tắc diễn giải về con người và các giai đoạn đời sống.
              </p>
              <p>
                Cần phân biệt Tử Vi Đẩu Số với nội dung “tử vi hôm nay” hoặc “tử vi theo con giáp”:
                lá số Đẩu Số gắn với nhiều dữ liệu sinh hơn và có quy trình an sao chi tiết.
              </p>
              <div className={styles.callout}>
                <span className={styles.calloutIcon} aria-hidden="true">✦</span>
                <p><b>Điểm cốt lõi:</b> trong Tử Vi, một sao không tự quyết định toàn bộ ý nghĩa.
                  Vị trí cung, tổ hợp sao, các cung liên hệ và thời kỳ đang xét đều cần được đặt cạnh nhau.</p>
              </div>
            </section>

            <section id="nguon-goc" className={styles.section}>
              <p className={styles.sectionIndex}>02 / BỐI CẢNH VĂN HÓA</p>
              <h2>Nguồn gốc: giữa lịch sử và truyền thuyết</h2>
              <p>
                Tử Vi Đẩu Số thuộc bối cảnh văn hóa Trung Hoa, gắn với hệ tư tưởng âm dương,
                ngũ hành và cách biểu đạt thế giới bằng thiên can, địa chi. Truyền thuyết thường
                nhắc đến đạo sĩ <strong>Trần Đoàn (Hi Di)</strong> thời Tống; tuy nhiên, việc quy ông
                là người sáng lập không phải một sự kiện lịch sử đã được chứng minh chắc chắn.
              </p>
              <p>
                Qua các bộ sách và quá trình truyền bá, Tử Vi hình thành nhiều cách an và luận khác
                nhau. Khi nghiên cứu, cần ghi rõ đang dùng tài liệu hoặc quy tắc của trường phái nào,
                thay vì mặc nhiên xem mọi bảng an sao là giống nhau.
              </p>
            </section>

            <section id="la-so" className={styles.section}>
              <p className={styles.sectionIndex}>03 / NGUYÊN LÝ LẬP LÁ SỐ</p>
              <h2>Một lá số được hình thành như thế nào?</h2>
              <p>
                Quy trình thường bắt đầu bằng việc xác định <strong>ngày giờ sinh theo lịch âm</strong>
                và giờ địa chi. Từ đó người lập lá số an cung Mệnh, cung Thân, xác định ngũ hành
                cục, sắp xếp mười hai cung và an chính tinh, phụ tinh, Tứ Hóa theo các phép tính
                của hệ thống đang dùng. Sau cùng là các lớp vận hạn theo thời gian.
              </p>
              <div className={styles.process}>
                <div><span>01</span><strong>Ngày giờ sinh</strong><small>Âm lịch, giờ địa chi, giới tính</small></div>
                <div><span>02</span><strong>Địa bàn 12 cung</strong><small>Mệnh, Thân và ngũ hành cục</small></div>
                <div><span>03</span><strong>An sao</strong><small>Chính tinh, phụ tinh, Tứ Hóa</small></div>
                <div><span>04</span><strong>Xem vận</strong><small>Đại vận, Tiểu vận, lưu niên</small></div>
              </div>
              <p>
                Giờ sinh đặc biệt quan trọng vì sự thay đổi giờ địa chi có thể làm thay đổi vị trí
                của các cung và các sao. Với trường hợp sinh gần ranh giới ngày hoặc tháng nhuận,
                cần kiểm tra kỹ quy ước lịch và múi giờ của công cụ an số.
              </p>
            </section>

            <section id="muoi-hai-cung" className={styles.section}>
              <p className={styles.sectionIndex}>04 / HỆ THỐNG CUNG</p>
              <h2>Mười hai cung trên lá số Tử Vi</h2>
              <p>
                Mỗi cung đại diện cho một chủ đề trong hệ thống diễn giải truyền thống.
                Những tên gọi dưới đây là các lĩnh vực biểu tượng, không phải các phép đo khoa học
                về tính cách, tài sản hay sức khỏe.
              </p>
              <div className={styles.palaceGrid}>
                {twelvePalaces.map((palace, index) => (
                  <div className={styles.palaceCard} key={palace.name}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{palace.name}</h3>
                    <p>{palace.description}</p>
                  </div>
                ))}
              </div>
              <p className={styles.smallNote}>Cung Thân là một lớp thông tin bổ sung, không tạo ra cung thứ mười ba.</p>
            </section>

            <section id="chinh-tinh" className={styles.section}>
              <p className={styles.sectionIndex}>05 / HỆ THỐNG SAO</p>
              <h2>Mười bốn chính tinh</h2>
              <p>
                Mười bốn chính tinh là nhóm sao trung tâm trong nhiều cách lập lá số.
                Thông thường chúng được trình bày thành hai nhóm theo hệ thống an sao:
              </p>
              <div className={styles.starColumns}>
                <div className={styles.starPanel}>
                  <p className={styles.starPanelLabel}>NHÓM TỬ VI</p>
                  <h3>6 chính tinh</h3>
                  <div className={styles.starTags}>{starsTuVi.map((star) => <span key={star}>{star}</span>)}</div>
                </div>
                <div className={styles.starPanel}>
                  <p className={styles.starPanelLabel}>NHÓM THIÊN PHỦ</p>
                  <h3>8 chính tinh</h3>
                  <div className={styles.starTags}>{starsThienPhu.map((star) => <span key={star}>{star}</span>)}</div>
                </div>
              </div>
              <p>
                Bên cạnh chính tinh còn có phụ tinh, vòng sao, sát tinh và các sao lưu.
                Một số tài liệu dùng ký hiệu <strong>M / V / Đ / B / H</strong> để ghi mức
                <strong> Miếu / Vượng / Đắc / Bình / Hãm</strong> theo bảng tra của từng trường phái.
                Đây là phân loại nội bộ của hệ thống Tử Vi, không nên tách riêng khỏi toàn bộ lá số.
              </p>
            </section>

            <section id="tam-hop" className={styles.section}>
              <p className={styles.sectionIndex}>06 / QUAN HỆ GIỮA CÁC CUNG</p>
              <h2>Tam hợp, Xung chiếu và Tứ Hóa</h2>
              <div className={styles.insightGrid}>
                <div className={styles.insightCard}>
                  <span className={styles.insightSymbol} aria-hidden="true">△</span>
                  <h3>Tam hợp</h3>
                  <p>Đọc cung đang xét cùng hai cung nằm trong cùng một nhóm Tam hợp để thấy mối liên hệ giữa các chủ đề.</p>
                </div>
                <div className={styles.insightCard}>
                  <span className={styles.insightSymbol} aria-hidden="true">↔</span>
                  <h3>Xung chiếu</h3>
                  <p>Đối chiếu cung đối diện nhằm bổ sung góc nhìn, không chỉ nhìn vào các sao tại một cung riêng lẻ.</p>
                </div>
                <div className={styles.insightCard}>
                  <span className={styles.insightSymbol} aria-hidden="true">✧</span>
                  <h3>Tứ Hóa</h3>
                  <p>Hóa Lộc, Hóa Quyền, Hóa Khoa và Hóa Kỵ là một lớp biểu tượng quan trọng khi kết hợp với hệ sao và cung.</p>
                </div>
              </div>
              <p>
                Trong thực hành, “Tam phương tứ chính” thường chỉ cách xem xét chính cung,
                hai cung Tam hợp và cung Xung chiếu. Đây cũng là lý do không nên kết luận
                một cung tốt hay xấu chỉ từ một tên sao.
              </p>
            </section>

            <section id="van-han" className={styles.section}>
              <p className={styles.sectionIndex}>07 / LỚP THỜI GIAN</p>
              <h2>Đại vận, Tiểu vận và tháng vận</h2>
              <p>
                Lá số gốc được lập từ dữ liệu sinh, trong khi các lớp vận đưa thêm yếu tố thời
                gian vào cách đọc truyền thống. Tên gọi, phương pháp an vận và quy ước tháng
                có thể có biến thể giữa các tài liệu.
              </p>
              <div className={styles.timeCards}>
                <div><span>10 năm</span><h3>Đại vận</h3><p>Giai đoạn dài, được xét theo từng chặng tuổi trong hệ thống an vận.</p></div>
                <div><span>1 năm</span><h3>Tiểu vận</h3><p>Lớp xem xét riêng của năm vận đang chọn.</p></div>
                <div><span>12 tháng</span><h3>Tháng vận</h3><p>Lớp vận theo tháng âm lịch trong năm đang xét, tùy phép an.</p></div>
              </div>
              <p>
                Một cách đọc có trách nhiệm sẽ tách bạch <em>vị trí sao gốc</em> và
                <em> các sao lưu theo thời gian</em>, đồng thời tránh suy diễn một biến động đơn lẻ
                thành dự báo chắc chắn.
              </p>
            </section>

            <section id="cach-doc" className={styles.section}>
              <p className={styles.sectionIndex}>08 / DÀNH CHO NGƯỜI MỚI</p>
              <h2>Năm bước đọc lá số có hệ thống</h2>
              <div className={styles.steps}>
                {readingSteps.map((step) => (
                  <div className={styles.step} key={step.step}>
                    <span>{step.step}</span>
                    <div><h3>{step.title}</h3><p>{step.body}</p></div>
                  </div>
                ))}
              </div>
            </section>

            <section id="tan-luan" className={styles.section}>
              <p className={styles.sectionIndex}>09 / GÓC NHÌN CỦA WEBSITE</p>
              <h2>Tử Vi Tân Luận: minh bạch quy tắc, thận trọng kết luận</h2>
              <p>
                Tử Vi Tân Luận hướng đến việc trình bày lá số theo cách <strong>dễ đọc, có thể
                đối chiếu và tôn trọng tính hệ thống</strong>. Công cụ tách rõ chính tinh,
                phụ tinh, các cung liên hệ, Đại vận và sao lưu của năm xem; người đọc có thể
                xem cấu trúc trước khi đi đến nhận định.
              </p>
              <p>
                Cách tiếp cận này không đồng nghĩa việc một phần mềm hay một hệ an sao đã được
                chứng minh có khả năng dự đoán tương lai. Nên xem Tử Vi như một di sản tri thức
                và hệ biểu tượng văn hóa để nghiên cứu, chiêm nghiệm, hơn là căn cứ duy nhất
                cho quyết định về sức khỏe, tiền bạc, sự nghiệp hoặc các mối quan hệ.
              </p>
              <div className={styles.actionBand}>
                <div><span>THỰC HÀNH</span><h3>Đọc kiến thức, rồi đối chiếu trên lá số.</h3><p>Công cụ Tử Vi Tân Luận hỗ trợ nhập ngày giờ sinh, xem địa bàn 12 cung và các lớp vận.</p></div>
                <Link href="/">Lập lá số Tử Vi <span aria-hidden="true">↗</span></Link>
              </div>
            </section>

            <section id="hoi-dap" className={styles.section}>
              <p className={styles.sectionIndex}>10 / GIẢI ĐÁP</p>
              <h2>Câu hỏi thường gặp</h2>
              <div className={styles.faqs}>
                {faqs.map((item) => (
                  <details key={item.question} className={styles.faq}>
                    <summary>{item.question}<span aria-hidden="true">+</span></summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className={styles.references} aria-labelledby="sources-heading">
              <p className={styles.sectionIndex}>ĐỌC THÊM</p>
              <h2 id="sources-heading">Nguồn tham khảo</h2>
              <p>Bài viết được biên soạn lại theo ngôn ngữ nhập môn, có phân biệt thông tin truyền thống và giới hạn kiểm chứng.</p>
              <ul>
                <li><a href="https://www.daokeyi.com/vi/ming/tu-vi/tu-vi-dau-so/" target="_blank" rel="noopener noreferrer">Daokeyi — Tử Vi Đẩu Số: tên gọi, lịch sử, 12 cung và 14 chính tinh</a></li>
                <li><a href="https://www.tuvithayton.vn/cach-xem-la-so-tu-vi" target="_blank" rel="noopener noreferrer">Tử Vi Thầy Tôn — Cách xem lá số cho người mới</a></li>
                <li><a href="https://aas.org/faq/whats-difference-between-astronomy-and-astrology" target="_blank" rel="noopener noreferrer">American Astronomical Society — Phân biệt thiên văn học và chiêm tinh</a></li>
                <li><a href="https://openstax.org/books/astronomy-2e/pages/2-3-astrology-and-astronomy" target="_blank" rel="noopener noreferrer">OpenStax Astronomy 2e — Vấn đề kiểm chứng chiêm tinh</a></li>
              </ul>
              <p className={styles.disclaimer}>Nội dung nhằm cung cấp kiến thức văn hóa và tham khảo; không phải tư vấn y tế, pháp lý, tài chính hoặc dự báo có cơ sở khoa học.</p>
            </section>
          </article>
        </div>

        <footer className={styles.footer}>
          <span>© Tử Vi Tân Luận · tuvi.softsama.com</span>
          <div><Link href="/">Trang lập lá số</Link><a href="#noi-dung">Về đầu mục lục ↑</a></div>
        </footer>
      </div>
    </main>
  );
}
