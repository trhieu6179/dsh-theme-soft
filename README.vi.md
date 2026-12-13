# dsh-theme-soft

[English](README.md) · **Tiếng Việt** · [中文](README.zh-CN.md)

Theme sáng **và** tối cho [DeepSeek Harness](https://github.com/deepseek-ai)
(DSH) theo phong cách tiết chế lấy cảm hứng từ YouTube, gộp với cột
**Environment kiểu Claude (Claude-style)** trong sidebar phải gốc. Một plugin duy nhất gồm giao diện
mới, chọn màu nhấn, ngôn ngữ giao diện Tiếng Việt / English / 中文 giản
thể, và bảng thẻ bay hiện workspace, kết nối MCP, plugin đã cài, phân bổ
context, trạng thái auto-compact và thay đổi Git.

![Cột Environment với các thẻ bay, giao diện sáng](docs/images/vi/environment-light.png)

*Giao diện sáng: cột Environment là cột thật trong sidebar phải (khung
chat co lại bên cạnh), mỗi vùng là một thẻ bay thu gọn được riêng.*

![Cột Environment với các thẻ bay, giao diện tối](docs/images/vi/environment-dark.png)

*Giao diện tối, chăm ngang bản sáng.*

## Tính năng

- **Sáng / Tối / Theo hệ thống** — theo tuỳ chọn gốc
  **Settings → General → Appearance**; plugin không thêm nút trùng.
  - Sáng: nền `#fcfcfc`, nút chính đen, nút phụ `#f2f2f2`, sidebar/
    header/ô nhập/menu kính trắng.
  - Tối: nền `#0f0f0f`, nút chính trắng, nút phụ `#272727`, bề mặt kính
    tối, thanh cuộn/thẻ cột phải/nền terminal đồng bộ. Chữ đạt tương
    phản WCAG AA ở cả hai bản.
- **Màu nhấn** — **Settings → General → Màu nhấn**, ngay dưới
  Appearance. Sáu màu: Hồng (mặc định), Xanh dương, Xanh lá, Cam, Tím,
  Trung tính. Đổi là áp ngay, không tải lại, cho vệt loang nền, vệt màu ở
  góc pill/tab/hàng đang chọn, vùng bôi đen, vòng focus, liên kết và
  badge nhấn. Nút chính luôn đen/trắng. Lựa chọn lưu ở `localStorage`
  (`dsh-theme-soft:accent`).
- **Ngôn ngữ giao diện: Tiếng Việt / English / 中文** —
  **Settings → General → Ngôn ngữ** (hàng của plugin, dưới Màu nhấn).
  Đổi là áp ngay và đồng bộ với locale service của DSH: plugin đăng ký
  tiếng Việt thành language pack (kèm từ điển nhỏ
  `common`/`settings.locale`) cùng từ điển đầy đủ của chính plugin, nên
  mục Language gốc của DSH và hàng này luôn khớp nhau. Phạm vi nói rõ:
  mọi chuỗi của plugin dịch đủ 3 ngôn ngữ; phần DSH gốc chưa có từ điển
  tiếng Việt sẽ hiện tiếng Anh, còn English và 中文 dùng bản dịch sẵn của
  DSH. Chưa từng chọn thì theo locale DSH, rồi trình duyệt, rồi tiếng
  Việt. Lựa chọn lưu ở `localStorage` (`dsh-theme-soft:language`) và qua
  locale service vào tuỳ chọn host của DSH.
- **Nền mesh mềm + kính lỏng** — vệt loang màu nhấn/xám nhẹ và hạt cực
  mịn phủ toàn khung (chat, sidebar, cột phải, terminal), bề mặt chrome
  kính mờ blur + saturate với mép sáng, code/bảng/markdown gần đặc cho
  dễ đọc, có fallback khi không hỗ trợ `backdrop-filter` và khi bật
  `prefers-reduced-transparency`. Không đường nét cắt chữ, không
  animation.
- **Pill ửng màu ở góc** — hàng session/tab/pill/chip/tag đang chọn gần
  trắng (sáng) hoặc kính tối (tối), màu nhấn chỉ ửng ở góc trên trái.
  Không viền lộ; tách lớp bằng bóng mềm và mép sáng.
- **Một nút Environment duy nhất** — pill **Environment** ở góc phải trên
  của header session (icon + nhãn + chấm trạng thái + Context %) mở/đóng
  cột. Nút mở cột phải gốc được che bằng cơ chế shadowing slot chính
  thống (priority thấp nhất được render) nên header không bao giờ có hai
  nút mở cột phải; gỡ plugin là nút gốc trở lại, phím tắt và guide tab
  không bị đụng. Màn hình hẹp pill rút còn icon + phần trăm.
- **Cột Environment** — tab thật trong sidebar phải (mục guide **Env**,
  sau Browser), không phải popup: trên desktop là cột grid riêng, khung
  chat co lại bên cạnh; Terminal, Files, xem file và Browser vẫn là tab
  anh em. Bên trong, mỗi vùng là một thẻ bay độc lập (bo góc lớn, bóng
  mềm hai lớp, viền mảnh, vệt màu nhấn ở góc) và **thẻ nào cũng thu gọn
  được** bằng header, khi đóng vẫn hiện tóm tắt. Trạng thái thẻ lưu ở
  `localStorage` (`dsh-theme-soft:environment-cards:v1`). Các thẻ từ trên
  xuống:
  - **Workspace** — tên/đường dẫn workspace hiện tại, chip branch Git và
    GitHub `owner/repo` khi có, kèm hàng mở rộng **Hướng dẫn**
    (`AGENTS.md` và biến thể file hướng dẫn trung tính) và **Bộ nhớ**
    (`MEMORY.md`, chỉ mục bộ nhớ) liệt kê file thật sự tồn tại.
  - **Kết nối / MCP** — mỗi MCP server một hàng từ luồng trạng thái trực
    tiếp của MCP manager: chấm trạng thái, tên, số tool khi đã kết nối,
    badge trạng thái trung thực (chỉ ghi *Đã kết nối* khi manager báo
    `connected`). Hàng **Kỹ năng** liệt kê skill áp dụng cho phiên.
  - **Plugins** — mặc định thu gọn với tóm tắt dễ hiểu kiểu
    “6 plugin · 5 đang chạy”. Mở ra liệt kê bundle cài vào profile hiện
    tại (loại bundle nền và bundle tuỳ chọn đi kèm) kèm phiên bản và
    trạng thái trung thực (chỉ ghi *Đang chạy* khi có Loader entry
    active thật). Plugin tách rõ khỏi MCP server; plugin đồng thời đăng
    ký MCP server được ghi rõ cả hai.
  - **Context** — phần trăm đã dùng, used/window, thanh stacked và hàng
    Hội thoại / Công cụ / Hướng dẫn hệ thống (số chia nhóm ước lượng của
    token meter, chuẩn hoá theo tổng đã dùng và ghi rõ là ước lượng),
    phần trống tới ngưỡng auto-compact và vùng đệm auto-compact. Dòng
    phiên hiện cache hit / input / output.
  - **Auto-compact** — ngưỡng ước lượng
    (`min(80% cửa sổ, cửa sổ − 65.536)`, ghi rõ ước lượng vì phần dự trữ
    output và cấu hình ghi đè client không thấy), số token còn lại, và
    **Compact session** chạy lệnh `/compact` chính thống sau xác nhận
    ngay trong cột, tắt khi agent đang chạy. Hàng chọn **giới hạn cảnh
    báo** (Theo DSH, 50%, 60%, 70%, 80% hoặc 90% cửa sổ, nhớ trong
    `localStorage`) hiện ngưỡng token và số còn lại, vượt giới hạn thì
    trạng thái và nút Compact chuyển đỏ. Đây chỉ là nhắc việc của
    plugin: DSH rc.1 không có API cho plugin đổi ngưỡng auto-compact
    gốc, DSH vẫn tự compact theo ngưỡng của nó, có thể sớm hơn giới hạn
    bạn chọn.
  - **Changes** — `+thêm −xoá`, số file đổi/mới chưa theo dõi/nhị phân
    cho workspace Git, và nút **Tạo PR** chỉ mở trang compare của GitHub
    khi branch đã push và khác branch gốc; ngược lại nút tắt kèm lý do.
    Không tự push, không tự tạo PR.
- **Thanh cuộn** — rãnh trong suốt, thumb xám bo tròn mảnh (vùng bấm
  10px, hiện 6px), đậm hơn khi hover/bấm, cả hai bản sáng/tối.

![Hàng Settings cho giao diện, màu nhấn và ngôn ngữ](docs/images/vi/settings.png)

*Settings → General: Appearance, Màu nhấn và hàng ngôn ngữ
Tiếng Việt / English / 中文.*

![Các thẻ Environment thu gọn thành tóm tắt](docs/images/vi/environment-collapsed.png)

*Mỗi thẻ thu gọn thành một dòng tóm tắt; trạng thái được nhớ.*

![Thẻ Auto-compact với hàng chọn giới hạn cảnh báo](docs/images/vi/environment-autocompact.png)

*Thẻ Auto-compact: giới hạn cảnh báo Theo DSH / 50–90%, ngưỡng token và số
còn lại. Ảnh chụp dùng workspace demo cô lập, chỉ dữ liệu mẫu.*

## Yêu cầu

- DSH `>=0.3.0-rc.1 <0.4.0-0` (đã kiểm chứng với 0.3.0-rc.1), profile
  `web`.
- Không dependency runtime. `@deepseek-ai/cordis` là peer dependency do
  DSH cung cấp; các client service do host inject.

## Cài đặt

Từ thư mục local:

```sh
dsh plugin --profile web add file:/path/to/dsh-theme-soft
```

Khi repo GitHub đã công khai, cài tương tự bằng dạng rút gọn GitHub:

```sh
dsh plugin --profile web add github:trhieu6179/dsh-theme-soft
```

Sau đó restart service DSH và tải lại trang. Chọn Sáng, Tối hoặc Theo hệ
thống ở **Settings → General → Appearance**, chọn màu nhấn và ngôn ngữ ở
hai hàng plugin bên dưới, mở cột Environment bằng nút **Environment** ở
góc phải trên của header session hoặc mục **Env** trong guide sidebar
phải.

Nâng cấp từ plugin `dsh-context-panel` riêng trước đây: cài plugin này
rồi gỡ `dsh-context-panel` khỏi profile để chỉ còn nút Environment ở
header.

## Gỡ bỏ

```sh
dsh plugin --profile web remove dsh-theme-soft
```

Gỡ plugin sẽ gỡ lớp token, stylesheet, hàng Settings, tab Environment,
nút header và đăng ký language pack tiếng Việt, đồng thời khôi phục nút
mở cột phải gốc. Plugin không bao giờ ghi tuỳ chọn Appearance của bạn;
lựa chọn màu/ngôn ngữ/thẻ/giới hạn compact còn trong `localStorage` và bị bỏ qua khi
plugin vắng mặt.

## Bảo mật, quyền riêng tư và minh bạch

Plugin này được viết để người đa nghi cũng tự kiểm chứng được. Bảng dưới
chỉ tuyên bố điều mã thật sự làm; hãy kiểm tra trong
[`lib/client.js`](lib/client.js), [`src/index.js`](src/index.js),
[`src/environment.js`](src/environment.js) và bằng `npm test`.

| Hạng mục | Hành vi thật |
| --- | --- |
| Đọc | Context projection của phiên; luồng trạng thái MCP manager; danh sách bundle Plugin Manager + pha Loader; catalog kỹ năng; hàng workspace registry của phiên hiện tại; sự tồn tại (chỉ tên) của file hướng dẫn/bộ nhớ; metadata Git (branch, số thay đổi, GitHub owner/repo không credential). |
| Ghi | Bốn khóa `localStorage` (màu nhấn, ngôn ngữ, trạng thái thẻ, giới hạn cảnh báo compact); tuỳ chọn locale của DSH khi bạn chọn ngôn ngữ; lớp style/token trong DOM; lệnh `/compact` chính thống chỉ sau khi bạn xác nhận. Không ghi gì khác. |
| Mạng | `fetch` same-origin tới route host đã xác thực của chính plugin (`/theme-soft/api/bootstrap`, `/theme-soft/api/environment`). Không gọi mạng ra ngoài. **Tạo PR** chỉ mở liên kết compare GitHub khi bạn bấm. |
| Telemetry | Không có. Không analytics, không beacon, không báo lỗi về đâu. |
| Lệnh hệ thống | Host chạy `git` bằng `execFile` với argv cố định (không shell, không nội suy chuỗi), timeout 3 giây, tắt hooks/fsmonitor/pager, môi trường đã lọc biến nguy hiểm. Chỉ truy vấn đọc. |
| Không bao giờ hiện | Token, API key, header, giá trị env, URL chứa credential, đường dẫn nguồn của plugin, dữ liệu cấp quyền MCP, nội dung file, nội dung phiên hay khách hàng. Dữ liệu MCP/plugin được lọc còn tên/trạng thái/số lượng/phiên bản trước khi render, có test bằng secret giả. |
| Route host | Có xác thực (`auth: 'required'`), kiểm tra CSRF token + Origin. Workspace được host tra từ session id qua registry; đường dẫn client gửi không bao giờ được tin, và gốc Git phải chứa workspace. |
| Script cài đặt | Không có: không `preinstall`/`install`/`postinstall`/`prepare`, không dependency runtime, không mã minified/obfuscated. Whitelist `files` chỉ đóng gói `src`, `lib`, `cordis.patch.yml`, ba README và `LICENSE`. |

Tự rà mã:

```sh
npm test
grep -RnE "fetch\(|XMLHttpRequest|WebSocket|sendBeacon" lib src
grep -RnE "execFile|spawn|child_process" lib src
```

Một giới hạn nói thẳng: plugin DSH chạy cùng quyền tiến trình DSH, nên
bất kỳ plugin nào, kể cả plugin này, cũng nên được đọc mã trước khi cài.
README này không hứa an toàn tuyệt đối; nó chỉ rõ chỗ để bạn kiểm tra.

## Cơ chế

Nửa client đăng ký một lớp token override qua service chính thống
`ctx.theme.overrideTokens(source, tokens)`; mỗi token có cặp
`{ light, dark }` nên tuỳ chọn Appearance gốc đổi toàn bộ giao diện từ
cùng một lớp. Bóng elevation, nền mesh, bề mặt kính và pill ửng góc nằm
trong một `<style>` nhỏ dùng hook rc.1 đã kiểm chứng. Hàng màu nhấn và
ngôn ngữ đăng ký vào slot list chính thống `settings.general.item`
(order 12 và 13). Cột Environment là tab type đăng ký qua
`ctx.sidebarRightTabs`, thân nằm ở seat `sidebar.right.pane.tab`, cùng cơ
chế tab Files/Terminal/Browser đi kèm. Nút header đăng ký vào
`conversation.session.header.utilities`; nút mở cột gốc bị che trong
slot đơn `conversation.session.header.corner` ở priority −1 bằng
component rỗng (shadowing slot chính thống; disposer khôi phục nút gốc).
Đồng bộ ngôn ngữ dùng locale service chính thống (`ctx.locale`):
`addLanguage` cho tiếng Việt, `register` cho từ điển,
`setLocale`/`subscribe` đồng bộ hai chiều. Số context lấy từ session
projection; trạng thái MCP từ luồng manager; trạng thái plugin từ Plugin
Manager ghép pha Loader; thông tin workspace/Git từ route host chỉ đọc
đã xác thực của plugin. Không agent tool, không prompt section.

Giới hạn dữ liệu trên DSH 0.3.0-rc.1: số chia context chưa tách được MCP
tool, kỹ năng hay file bộ nhớ khỏi nhóm công cụ/hệ thống; tên từng tool
MCP và chế độ eager/deferred không có trong luồng trạng thái nên hàng
chỉ hiện số lượng và trạng thái; số tool plugin đóng góp không lộ đáng
tin cậy nên không đoán; ngưỡng auto-compact là ước lượng cận trên; phần
DSH gốc chưa có từ điển tiếng Việt sẽ hiện tiếng Anh.

## Phát triển

```sh
npm test   # node --test: token, tương phản, màu nhấn, từ điển,
           # đồng bộ ngôn ngữ, thẻ, lọc MCP/plugin, nút header,
           # metadata Git, route host, độ sạch package
```

Cấu trúc repo:

```text
lib/client.js          nửa client: theme, hàng Settings, cột Environment
src/index.js           nửa host: route chỉ đọc có xác thực
src/environment.js     thu metadata workspace/Git (chỉ đọc)
tests/                 bộ test node:test
docs/images/              ảnh chụp README theo ngôn ngữ: vi/, en/, zh-CN/ (chỉ dữ liệu demo)
cordis.patch.yml       bundle patch đăng ký plugin
```

Ảnh chụp dùng instance DSH cô lập với workspace/session demo, không có
workspace thật, khách hàng hay nội dung chat thật.

## Nhật ký thay đổi

- **v0.8.6** — Chip lựa chọn đang chọn (pill ngày trong lịch chạy
  và pill bật/tắt tương tự) nay đảo màu đen/trắng, chữ đậm, viền rõ;
  chip chưa chọn giữ nhạt. Trước đây mọi pill cùng vệt hồng nhạt nên
  không phân biệt được ngày đang chọn.
- **v0.8.5** — Ẩn nút list mở session panel gốc cạnh nút
  Environment; cột Environment thay thế panel đó nên header chỉ còn
  một nút mở panel. Menu và popover (gồm menu lệnh `/`) gần như đục
  ở cả sáng và tối, chữ chat phía sau không còn xuyên qua.
- **v0.8.4** — Ngôn ngữ giao diện Tiếng Việt / English / 中文 trong
  Settings, đồng bộ hai chiều với locale service của DSH (tiếng Việt
  đăng ký thành language pack; phần gốc chưa có từ điển tiếng Việt hiện
  tiếng Anh). Nút mở cột phải gốc bị che để header chỉ còn một nút
  Environment. README 3 ngôn ngữ kèm ảnh chụp, file LICENSE,
  `.gitignore`, mục rà bảo mật/minh bạch. Lý do PR từ host chuyển thành
  mã để client dịch.
- **v0.8.3** — Cột Environment chia thành thẻ bay, mỗi thẻ thu gọn độc
  lập kèm tóm tắt khi đóng; trạng thái thẻ được nhớ. Badge trạng thái
  gọn, tóm tắt Plugins dễ hiểu, nhãn tab rút thành **Env**.
- **v0.8.2** — Nút Environment chuyển lên góc phải trên của header
  session; thêm mục Plugins dưới Kết nối/MCP; dò file hướng dẫn chỉ còn
  file trung tính.
- **v0.8.1** — Compact đọc đúng dạng kết quả chính thống; Git chạy tiền
  tố an toàn cố định và môi trường đã lọc; route host đăng ký qua
  optional injection nên profile headless vẫn tải theme.
- **v0.8.0** — Gộp panel context cũ thành cột Environment trong sidebar
  phải gốc: workspace/branch, hàng Hướng dẫn/Bộ nhớ, danh sách MCP trực
  tiếp, Kỹ năng, phân bổ context kèm ước lượng auto-compact, Compact
  session, thay đổi Git, Tạo PR.
- **v0.7.0** — Sáng và tối chăm ngang nhau; chọn màu nhấn sáu màu, áp
  ngay và được nhớ.
- **v0.6.x** — Hướng trắng/đen tiết chế, nền mesh, thanh cuộn mới, nền
  phủ toàn khung gồm cột phải và terminal.
- **v0.1.0–v0.5.0** — Lớp token Soft UI, thẻ nổi, kính lỏng, pill ửng
  góc, các vòng thử họa tiết nền.

## Giấy phép

MIT © 2026 TrHieu6179 — xem [LICENSE](LICENSE).

Plugin này không phải sản phẩm chính thức của DeepSeek hay Anthropic và không liên kết với Claude. Tên và thương hiệu DSH, DeepSeek, Claude thuộc về chủ sở hữu tương ứng; giấy phép MIT chỉ áp dụng cho mã nguồn và tài liệu của plugin này.
