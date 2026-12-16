# Research: 台灣無電商需求的實體零售小店——經營痛點與 Google 搜尋關鍵字

**Date**: 2026-12-16
**Mode**: Deep（3 輪 × 3 researcher）
**Queries executed**: 約 35 組 web search + 90 個 Google autocomplete 種子字（suggestqueries.google.com，hl=zh-TW、gl=tw）
**Sources consulted**: 約 70 kept / 約 100 total
**範圍**: 台灣；需要零售 POS、不需要線上購物的獨立實體店（選物店、雜貨店、服飾、文具、寵物用品、花店、二手／古著、美妝小店、3C 配件、市集攤商）。不含餐飲。
**ℹ️ Note**: autocomplete 只證明「有人這樣打字」，不提供搜尋量，也分不出打字的是店家還是消費者。要排優先順序，需要 Keyword Planner 或 GSC 的實際數字（見 Gaps）。

## Summary

這群店家的痛點集中在四個每天都會發生的時刻：**結帳當下**（計算機算錯價、找零、客人沒帶現金就走掉）、**收店對帳**（現金跟帳對不上、多人共用抽屜、寄賣分潤）、**庫存**（不知道還剩多少、盤點要關店、Excel 跟架上對不起來、買錯貨壓庫存），以及**發票與稅**（營業額多少要開發票、國稅局查定繳款書、電子發票字軌、作廢還是折讓）。外圍還有一層 POS 沒法解決、但會左右他們選工具的壓力：房租、商圈人潮下滑、2027 年最低工資調到月薪 30,900／時薪 205、找不到店員、熟客流失。

他們的搜尋行為有很明確的模式。第一是「症狀句」，例如 `收銀機 統編打不出來`、`條碼機刷不出來`、`刷卡機忘記日結怎麼辦`、`發票 作廢 太 多`。第二是「門檻問句」，例如 `營業額多少要開發票`、`營業額多少要繳營業稅`。第三是「工具＋價格修飾詞」，例如 `零售pos系統免費`、`pos 買斷`、`ipad pos 系統 免費`、`pos系統政府補助`。第四是「加 ptt／dcard 找同業意見」，例如 `零售pos系統推薦ptt`、`標籤機推薦dcard`、`選物店創業dcard`。還沒導入 POS 的店留下很重的 Excel 痕跡：`進銷存excel範本下載`、`庫存管理 excel 掃描`、`盤點表範例`。

## Findings

### A. 經營痛點

1. **結帳現場：算錯價、尖峰手忙腳亂、客人沒現金就流失** — 一家盲盒店的家人在 2026 年 12 月描述：「平常都是用計算機結帳 每天收店後再另外整理營業額跟商品銷售紀錄」，「有些系列外盒長得很像 但價格其實有差 忙起來就很怕一不小心看錯價格」，活動人多時「光是結帳就很容易手忙腳亂」[Dcard 262571225](https://www.dcard.tw/f/startup/p/262571225)。市集攤商的版本更直接：只收現金和轉帳，客人「去提款回來，發現喜歡的東西被買走了」；留言說「不能刷卡最近很致命ㄟ 超常找不到提款機」，也有人問「文創新手初參加市集 會推薦準備多少零用金呢?」[Dcard 255973309](https://www.dcard.tw/f/startup/p/255973309)。反過來，二手親子市集的攤主備了 QR 收款，卻「所有客人都用現金購買……事先真的要準備大量零錢、零鈔，才不會碰到找不開的窘境」[sysbookmarks 2025](https://sysbookmarks.com/little_tree_market_2025_autumnandwinter/)。一物一價的手作攤主則是「自己無法完全記住，所以就乾脆標了價格」[ANarration 2025](https://anarration.tw/hello-market/)。換句話說，現金跟電子支付他們兩種都得收。

2. **庫存與盤點：最常被說「會天天抓狂」的一項** — 雜貨店主問 POS 該有什麼功能，最高共識的回覆是「一定要有『庫存』+『盤點管理』，這兩個沒做好你會天天抓狂」，以及「一開始用便宜POS都沒有進銷存分析，結果一直買錯貨、壓庫存」[Dcard 258553406](https://www.dcard.tw/f/startup/p/258553406)。客人問有沒有貨，就「得跑去倉庫翻半天 有時候找了一圈才發現已經賣完了」[Dcard 262571225]。盤點頻率的行規是「正常小門市都是一個月小盤一次。兩個月大盤一次」，每天點檯面約 15 分鐘，店員說「搞死人」[PTT ServiceInfo 2017](https://www.ptt.cc/bbs/ServiceInfo/M.1504015128.A.834.html)。需求還包括：超過 6 個月沒動的滯銷品、銷售排行、庫存週轉率，以及「單品毛利高但銷量低」[Dcard 258553406]；單位換算扣庫存（24 罐水 = 1 箱）和庫存水位提醒[Dcard 255036667](https://www.dcard.tw/f/startup/p/255036667)。在用 POS 之前，多數店是用 Excel 撐，autocomplete 的痕跡很重：`進銷存excel範本下載`、`進銷存excel下載免費表格`、`庫存管理 excel 掃描`、`google excel 庫存管理`、`盤點表範例`（見 Keyword 表）。

3. **收店對帳：現金對不上、多人共用抽屜、誰來賠** — 員工那一側的 Dcard 文章把這個問題講得很具體：「收銀g只有一台，太多人碰了，整個帳就一團亂」，「要調帳補帳弄個半天」[Dcard talk 262577155](https://www.dcard.tw/f/talk/p/262577155)；「櫃檯現金短少 要員工賠錢合理嗎」，老闆讓早晚班平分、又不給明細[Dcard job 262312670](https://www.dcard.tw/f/job/p/262312670)。這三篇都來自餐飲店，但同一個抽屜問題在零售店一樣存在。月底對帳靠「紙本單據+腦補，常常記錯，報錯價錢自己吞」[Dcard 258553406]。廠商文章歸納的短少原因有：付款方式按錯、現金退款沒建單、「從抽屜拿錢買東西，沒寫支出單」、找錯錢；銀行入帳比收銀總額少，多半是手續費、尚未撥款或退刷[metabiz](https://metabiz.one/zh-tw/insights/topics/pos-checkout-invoice)。這類廠商內容只拿來對照用語，不當作證據。雜貨店的賒帳還款沒登記，目前只有廠商說法[Lamxo](https://lamxo.com/zh-TW/blog/store-debt-payment-into-shift)。
   > ⚠️ 零售店主本人談交班與賒帳的第一手證據尚缺，目前是員工端（餐飲）與廠商端說法。

4. **發票與營業稅：門檻焦慮與「信箱突然多一張繳款書」** — 規則本身很清楚：月銷售額未達 10 萬（買賣業）免徵營業稅；10–20 萬按 1% 查定、按季開徵；達 20 萬或經國稅局認定就得用統一發票、稅率 5%[我的E政府 115-05-08](https://www.gov.tw/News_Content_26_597260)；財政部 2026-03-19 重申小規模營業人仍可免用統一發票[財政部](https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=3ee59a0b82a94e35a7cfc684d8e12d0d)。痛點在於「查定」是國稅局依房租、薪資、費用率推估，不是看實際營業額，店家常常不服；家人幫忙也算員工。被核定改用統一發票卻沒照做，可罰 3,000–30,000 元。轉換後還得每兩個月申報，而且 3 年內不能改回來（紅點商務中心林鼎鈞律師整理，URL 未擷取）。會計事務所的常見問題正是「國稅局查定的營業額跟我實際賣的不一樣，可以調整嗎？」[安博力 2026](https://aabore.com/blog/articles/business-tax-filing-small-business.php)。一位選物店主回顧創業：「第一次做生意，沒想過創業要開發票、付關稅、支付員工勞健保，開銷比原來想的多更多。」[看雜誌 2024](https://www.watchinese.com/article/2024/27060)。autocomplete 也證實這是高頻問題：`營業額多少要開發票`、`營業額超過多少要開發票`、`營業額多少要繳營業稅`、`小規模營業人查定課稅`、`免用統一發票收據寫法`、`免用統一發票收據可以報帳嗎`。

5. **開電子發票之後的操作痛點** — 開立電子發票要先向國稅局申請字軌，再到平台取號；每期要上傳空白未使用字軌；作廢或更正要經買受人同意並保存 5 年；有實體店面就必須備有能讀共通性載具的掃描設備[電子發票實施作業要點 115-04-22](https://law-out.mof.gov.tw/LawContent.aspx?id=FL041411)。自 2025-01-01 起，B2C 發票須在開立翌日起 2 日內存證，B2B 是 7 日內；逾期或不實可處 1,500–15,000 元，依據是營業稅法第 48 條之 2[國稅局新聞稿轉載](https://www.lawtw.com/archives/1218901)。財政部的免費平台只能開 B2B，門市 B2C 要找加值中心或 POS 廠商[Eric CPA Notes](https://ericcpa.co/b2binvoice/)。機器故障開不出發票時要改用人工開立，並在申報時註明[統一發票使用辦法 §24-1](https://law-out.mof.gov.tw/LawContent.aspx?id=FL006084)。這正是「斷網還能不能開發票」的法定答案。autocomplete 裡的實際操作卡點包括 `收銀機 統編打不出來`、`收銀機發票忘記打統編`、`收銀機發票跳號`、`發票 作廢 折 讓 差別`、`發票 作廢 太 多`、`發票 折讓單 怎麼 開`、`電子發票 字軌 增加`、`電子發票 加值中心 費用`、`載具 掃描器`。應稅與免稅商品混賣（保健食品、乾貨）的分類開立，也是零售特有的需求[Dcard 258703477](https://www.dcard.tw/f/startup/p/258703477)。

6. **收款工具：申請門檻、手續費、撥款週期** — 傳統刷卡機要成為收單機構的特約商店，必須有稅籍或營業登記；NCCC 收保證金 6,000 元，部分銀行要最近 2 期 401 報表[SoftPick 2026](https://softpick.com.tw/guide/payment-fees-2026)，所以沒統編的攤商拿不到。市集留言問的就是「需要財力證明或是營業登記嗎？」[Dcard 255973309]。替代方案是手機感應收款：台新手付、TapPay 的「iPhone 卡緊收」、Android 的 MYPAY Tap。個人戶不需統編，但有月收款上限[SoftPick]、[Reservalue 2026](https://reservalue.net/zh/blog/tap-to-pay-on-iphone)、[點點全球](https://www.dotdot.cc/blog/iphone-tap-to-pay-merchant)。手續費方面，LINE Pay 公告 3%（未稅）且禁止店家加收；街口約 2.2–2.5%；台灣 Pay 由各銀行自訂；電支提領每筆約 15 元；撥款 T+1 與 T+7 對現金流影響很大[bossv 2026](https://www.bossv.com.tw/mobile-payment-fee-comparison/)。廠商文章的說法是「現金流吃緊的小店，週期比費率更痛」[OEN](https://oen.tw/news/3Hm6VNusEm6yHySg1RisXc97xN0)。另外有一個常被忽略的政策：查定課徵營業人只要委託行動支付業者、同意提供銷售資料，就能維持免用統一發票加 1% 稅率，期限延到 2028-12-31[我的E政府]。
   > ⚠️ 全支付實體店費率（2.2–2.5%）、iPhone 卡緊收在台灣的上線日與銀行名單，都只有廠商或比較文來源，未經官方確認。

7. **選 POS 本身就是痛點** — 零售店主明講「不要餐飲」：「不要找做餐飲、平板結帳的POS，說零售可以用，但系統常當機，結帳結到一半直接閃退」[Dcard 258553406]、「功能比較偏餐飲用的，很多庫存方面的功能都有問題」[Dcard 255036667]、標題寫「零售業pos系統 推薦（不要餐飲）」[Dcard 258703477]。換 POS 前的恐懼依序是：建檔太麻煩（「光是建檔就很麻煩」，有人建議問有沒有 Excel 匯入）、長輩學不會、除了設備費還有月租、斷網能不能結帳[Dcard 262571225]、低價 POS 沒客服、系統撐不起來只能「整套換掉，重花一次錢」[Dcard 258553406]、廠商「不服務了」被迫搬資料[Dcard 255036667]。價格偏好上明顯傾向買斷，例如有人抱怨 ERP「一年要噴七萬多...不能買斷」[Dcard 257126220](https://www.dcard.tw/f/startup/p/257126220)，市集 app 標榜 NT$250 買斷[BOO-POS](https://boo.zinerstudio.com/)。補助方面，臺灣雲市集已結束；商業發展署的「單店導入方案」補雲端訂閱方案的 50%、每店最高 10 萬，申請到 2027-10-20，但**不補一次買斷的 POS 與平板硬體**，而且要有稅籍、先付款[商業發展署公告](https://www.aoc.gov.tw/showPublic/793)、[metabiz 摘要](https://metabiz.one/zh-tw/archive/taiwan-tcloud-pos-kiosk-subsidy-guide-2026)。這解釋了 `pos系統政府補助` 為什麼會出現在 autocomplete。
   > ⚠️ Dcard POS 討論串中，點名陽昇、OEN POS、應援科技、CYBERBIZ、eztool 的回覆有不少疑似廠商置入；本報告只採用其中描述痛點的句子，不採用品牌推薦。

8. **營運大環境：房租、人潮、人力、熟客** — 台北東區、台中逢甲、高雄新堀江三大商圈 7,482 間店面中有 614 間歇業，2026 年 1 月空置率 9.7%；網友說「房東就是商圈殺手」、「賺的都給房東了」[東森 2026-05-21](https://news.ebc.net.tw/news/living/552639)。2025 年批發、零售、餐飲業合計超過 5,000 家公司解散，業者歸因於「租金上漲、人事成本增加及電商競爭」[TVBS 2026-04-01](https://news.tvbs.com.tw/money/3147234)。不過整體零售營業額其實在成長：2026 年 10 月年增 5.2%，連續 9 個月正成長[經濟部統計處 via MoneyDJ](https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=61a7361c-411c-4893-91b4-1a6638cca272)，可見壓力集中在獨立小店，不是整個產業。西門町 20 年店主的觀察是「店家成本沒變，收入變不穩」，以前開店撐 10–20 年，現在「最好也可以撐2到3年」[udn 2026-04-22](https://house.udn.com/house/story/123589/9454618)。人力面，最低工資自 2027-01-01 起為月薪 30,900、時薪 205[勞動部公告／中央社](https://www.cna.com.tw/news/ahel/202610160269.aspx)；魏如萱的選物雜貨店就是因為「投緣的新員工不好找」，找了 4、5 個月後收店[TVBS 2026-01-31](https://news.tvbs.com.tw/entertainment/music/3116433)。熟客經營沒有電商可依靠，就落到 LINE 官方帳號集點卡（2024-06-12 起只限好友使用）和 Google 商家評論（不得以折扣換評論，負評只能檢舉不能刪）[jajly](https://jajly.com/blog/line-coupon-reward-card)、[JRM](https://www.jrm.tw/search_engine_optimization/google-business-reviews-guide/)。autocomplete 顯示集點卡仍以紙本為主（`集點卡範本下載`、`集點卡製作`），Google 商家的搜尋則多半是卡在後台（`google商家驗證`、`google商家名稱無法更改`）。

9. **毛利、定價與現金流：「營業額不等於利潤」** — 9 年選物店主說「營業額不等於利潤。租金、人事、進貨、行銷、庫存，每一筆都是成本」[Threads @vivi.lifejourney](https://www.threads.com/@vivi.lifejourney)，但她現在兼做顧問，算半個行銷聲音。一位玩具選物店主的月營業額「從淡季十幾萬到破百萬都有」，他記帳「比較隨興」，唯一的目標是留兩個月週轉金；他也提到台灣流行「一窩蜂，風潮過了就會大量拋售」[看雜誌 2024]。小飾品賣家則有「囤貨焦慮 一直想降價賣」，同業建議「第一批樣品都只進1-2件」、滯銷品拿去當滿額贈[Dcard 253450628](https://www.dcard.tw/f/startup/p/253450628)。autocomplete 裡相關的店家意圖有 `毛利率多少合理`、`毛利率怎麼算`、`定價 怎麼 抓`、`店家 記帳 app`、`小 店家 記帳`。

### B. 業態特有痛點

| 業態 | 特有痛點 | 證據強度 |
|---|---|---|
| 市集攤商 | 現金找零、零用金、客人沒現金流失、沒統編辦不了刷卡機、收攤記帳、備貨預測失準、攤位費賠錢 | 商家原話（[Dcard 255973309]、[Dcard 253450628]、部落格） |
| 選物店／寄賣 | 寄賣銷售明細與分潤對帳、租櫃 vs 抽成兩種結算、同款被同業跟進削價、高單價滯銷 | 寄賣品牌方原話（[Threads @to.ma.to_oo](https://www.threads.com/@to.ma.to_oo/post/DEPDoTyzVhr)）＋店主訪談＋廠商 |
| 二手／古著 | 一件一物沒有 SKU、要自己編號貼條碼、保留中／已售出狀態 | 二手轉述（[vocus 2026](https://vocus.cc/article/6a2d839cfd8978000120a7a3)）＋廠商 |
| 服飾 | 尺寸 × 顏色多規格、換貨濫用、季末庫存、損耗被偷 | 僅有 2010–2014 年 PTT 舊文 |
| 寵物用品 | 大包分裝成小包的單位換算、飼料效期、會員價／儲值、洗澡套票 | 廠商（創辦人自己經營寵物店）[PonPonPet](https://www.ponponpet.com/pet-retail-pos) |
| 美妝小店 | 批號與效期、色號 × 容量 SKU、滿額贈 | 僅廠商 |
| 花店 | 花材成本與耗損怎麼算、節慶尖峰、訊息接單 | 店主原話（[Threads @rfayeflower](https://www.threads.com/@rfayeflower/post/C58O5jNvjWT)） |
| 自有商品的選物／手作 | 需要申請商品條碼（GS1）、條碼機與標籤機設定 | autocomplete：`商品條碼申請`、`國際條碼 申請費用`、`條碼機刷不出來` |
| 文具、3C 配件 | — | 沒有找到台灣店主的聲音 |

## Google 關鍵字地圖

標記：**AC** = 2026-12-16 Google autocomplete 實際出現（逐字）；**原話** = 商家在論壇的原句，可作長尾或文章標題；**推論** = 由痛點組出，未驗證。autocomplete 不含搜尋量，同一格內的排序只反映 Google 回傳順序。

### 1. 選收銀工具

| 關鍵字 | 證據 |
|---|---|
| 零售pos系統推薦、零售pos系統推薦ptt、零售pos系統比較、零售pos系統價格、零售pos系統免費 | AC |
| pos系統推薦、pos系統價格、pos系統 免費、pos系統是什麼、pos系統 教學、pos系統廠商 | AC |
| pos系統政府補助、pos系統補助 | AC |
| 收銀系統 零售、收銀系統免費、收銀系統 推薦、ipad 收銀系統 | AC |
| ipad pos 系統 免費、ipad pos 系統 推薦、ipad 收銀機、平板 收銀 系統 | AC |
| pos 買斷、pos 機 買斷、pos 系統 買斷、pos 月租 | AC |
| 收銀機哪裡買、收銀機 推薦 | AC |
| 條碼機推薦、條碼機價格、標籤機推薦ptt、標籤機推薦dcard、標籤機 精臣 | AC |
| 零售業pos系統 推薦（不要餐飲）、家裡小店想換新的POS系統、開店前想先搞懂POS該有什麼功能 | 原話（Dcard 標題） |
| POS 斷網 還能結帳嗎、POS 商品建檔 Excel 匯入、POS 換系統 資料轉移 | 原話（概念）；`pos 斷網` 在 AC 為空 |
| 單店導入 補助、AI POS 補助 申請、雲市集 結束 | 推論（官方計畫用語） |

### 2. 庫存、商品與盤點

| 關鍵字 | 證據 |
|---|---|
| 進銷存系統推薦、進銷存軟體免費、進銷存excel範本下載、進銷存excel下載免費表格、進銷存明細表excel下載 | AC |
| 庫存管理系統、庫存管理 excel 範例、庫存管理 excel 掃描、google excel 庫存管理、庫存表、庫存周轉率 | AC |
| 盤點表範例、盤點機、盤點 怎麼 盤、盤點 機 怎麼 用 | AC |
| 安全庫存量怎麼抓、安全庫存量設定 | AC（學生與製造業混雜） |
| 商品條碼申請、國際條碼 申請費用、商品條碼產生器、商品條碼製作、商品條碼策進會 | AC |
| 條碼機刷不出來、條碼機設定、條碼機碳帶、條碼機故障排除、標籤機怎麼用 | AC |
| 寵物用品店批發、二手店收購 | AC（業態清單中唯一的店家意圖） |
| 客人問有沒有庫存、超過6個月沒動的商品、一直買錯貨 壓庫存 | 原話 |
| 寄賣 對帳、寄賣 抽成、寄賣 拆帳、寄賣 銷售明細 | `寄賣 抽成` AC；其餘原話／推論 |
| 一件一物 條碼、古著店 庫存 管理、飼料 分裝 庫存、化妝品 效期 管理 | 推論（廠商用語） |

### 3. 收銀現金、交班與對帳

| 關鍵字 | 證據 |
|---|---|
| 收銀 短少、員工 偷錢 | AC（只回傳原字串，量小） |
| 零用金表格excel、零用金記帳表格、零用金收支表 | AC |
| 刷卡機忘記日結怎麼辦、刷卡機刷退操作 | AC |
| 櫃檯現金短少 要員工賠錢合理嗎、收銀機少錢需要自己吸收 | 原話（員工端標題） |
| 交班 現金對不上、現金短溢、盲結、開班備用金 | 推論（廠商用語）；`交班 對帳` AC 為空 |
| 擺攤 零用金 準備多少、市集 記帳 方式、擺攤 找零 | 原話 |

### 4. 發票與營業稅

| 關鍵字 | 證據 |
|---|---|
| 營業額多少要開發票、營業額超過多少要開發票、營業額多少要繳稅、營業額多少要繳營業稅 | AC |
| 小規模營業人營業稅起徵點、小規模營業人查定課稅、小規模營業人稅籍登記流程、小規模營業人借址登記 | AC |
| 免用統一發票收據、免用統一發票收據寫法、免用統一發票收據可以報帳嗎、免用統一發票收據金額上限、免用統一發票章 | AC |
| 收銀機 統編打不出來、收銀機發票忘記打統編、收銀機發票跳號、收銀機發票遺失、收銀機發票沒有稅額 | AC |
| 發票 作廢重開、發票 作廢 期限、發票 作廢 折 讓 差別、發票 作廢 太 多、發票 折讓單 怎麼 開 | AC |
| 電子發票 字軌申請、電子發票 字軌 取號、電子發票 字軌 增加、工商憑證 電子發票 字軌 | AC |
| 電子發票 加值中心 推薦、電子發票 加值中心 費用、電子發票 加值中心 比較、電子發票 免費 | AC |
| 載具 掃描器、載具 掃描輸入 | AC |
| 稅籍登記流程、稅籍登記線上申請、營業登記申請、商業登記申請書 | AC |
| 國稅局 查定 營業額 不準、營業稅查定課徵 繳款書、行動支付 免用統一發票 租稅優惠 | 推論（事務所 FAQ 與官方用語） |
| 應稅 免稅 商品 結帳 開發票 | 原話 |

### 5. 收款與手續費

| 關鍵字 | 證據 |
|---|---|
| 刷卡機申請、刷卡機手續費比較、刷卡機手續費 | AC |
| 手機 刷卡機、手機 刷卡收款、手機 刷卡 app、手機 刷卡 機 手續 費、tap to pay 台灣 | AC |
| line pay 店家手續費、line pay 店家 抽 成、line pay 店家申請、line pay 店家 後台 | AC |
| 街口 店家申請、街口 店家 手續費、店家 行動支付 手續費、行動支付 手續費 比較 | AC |
| 刷卡機 申請 個人 沒有統編、iPhone 卡緊收、台新手付 擺攤、全支付 店家申請 | 推論／原話（`台新手付` 出自市集留言） |
| 市集 收款、市集擺攤、市集報名 | AC（`擺攤` 被小說名稱淹沒，要用「市集」） |

### 6. 會員、回購與在地曝光

| 關鍵字 | 證據 |
|---|---|
| 會員系統免費、會員系統 推薦、會員系統 line、會員系統 excel、會員系統app | AC |
| 集點卡製作、集點卡範本下載、集點app | AC |
| google商家申請、google商家驗證、google商家管理員、google商家名稱無法更改、google商家客服 | AC |
| 禮券定型化契約應記載及不得記載事項、儲值金 法規 | AC（店家或消費者不明） |
| Google 評論 怎麼增加、負評 怎麼刪、LINE 集點卡 好友才能用 | 推論（文章段落主題） |

### 7. 成本、定價與店面

| 關鍵字 | 證據 |
|---|---|
| 毛利率怎麼算、毛利率多少合理、毛利率計算機、定價 怎麼 算、定價 怎麼 抓 | AC（學生混雜） |
| 店家 記帳 app、店家 記帳 excel、小 店家 記帳 | AC |
| 店租行情、店租漲多少合理、店租 營業稅、店租 報稅 | AC |
| 頂讓店面、頂讓合約書、頂讓合約範本下載、頂讓591 | AC |
| 工讀生 時薪 2026、排班app、排班表、排班制勞基法 | AC（求職者混雜；2027 起官方用語為「最低工資」） |
| 開店需要準備什麼、開店 要 執照 嗎、選物店創業dcard | AC |
| 營業額 不等於 利潤、囤貨 降價 出清、攤位費 賠錢 | 原話 |

### 搜尋行為的四個模式

1. **症狀句、怎麼辦句**：店家是在問題發生的當下才搜，用字是症狀，不是功能名稱。例如 `收銀機 統編打不出來`、`條碼機刷不出來`、`刷卡機忘記日結怎麼辦`、`收銀機發票跳號`、`發票 作廢 太 多`。這類字很難被 POS 廠商的「功能介紹頁」接住，一篇直接回答症狀的文章接得住。
2. **門檻數字問句**：`營業額多少要開發票`、`營業額多少要繳營業稅`、`免用統一發票收據金額上限`。答案是固定數字，適合 answer-first 寫法。
3. **工具＋價格修飾詞**：`免費`、`買斷`、`月租`、`價格`、`補助`、`ipad`。價格敏感是一致的訊號。
4. **加 ptt／dcard 後綴**：`零售pos系統推薦ptt`、`標籤機推薦dcard`、`選物店創業dcard`。他們信任同業經驗勝過廠商頁面。

另外有幾個痛點，論壇上講得很多，但 autocomplete 是空的：`pos 斷網`、`庫存 對不上`、`交班 對帳`、`小店 記帳`、`退貨 規定 實體店`、`擺攤 收款`、`感應 收款`。這代表搜尋量低或措辭分散，不代表痛點不存在；適合放在文章內文或 FAQ，不適合當主關鍵字。

## Conflicts & Caveats

- **整體零售成長 vs 小店收攤**：經濟部統計顯示零售營業額連 9 個月成長[MoneyDJ]，新聞卻是商圈空置與收攤潮[東森]、[TVBS]。兩者不矛盾：統計包含連鎖與電商（網路銷售占零售 14.8%，傑克奧帕引述經濟部統計處，URL 未擷取），壓力集中在獨立店。TVBS 的「5,000 間」是批發、零售、餐飲三業合計的公司解散數，不能當成零售小店的倒閉數。
- **現金 vs 電子支付**：市集商家一邊說「不能刷卡很致命」[Dcard 255973309]，另一邊卻遇到「所有客人都用現金」[sysbookmarks]。客群決定收款組合，兩種都要支援。
- **證據類型偏差**：零售店主的第一手聲音偏少，論壇內容以「選 POS」的討論串為主，交班、賒帳、效期、寵物、美妝主要是廠商說法。廠商內容只拿來看用語，不當作「店家真的這樣痛」的證據。
- **載具掃描器義務**：作業要點規定開立電子發票、且有實體店面的營業人要備掃描設備；免用統一發票的小規模營業人不開電子發票，本次沒有找到要求他們備掃描器的條文（推論：不適用）。
- **未經官方確認**：全支付實體店費率、iPhone 卡緊收在台灣的上線日與合作銀行、單店導入補助的細節（來自二手摘要，原始申請須知 PDF 未取得）。

## 對 DingPOS 內容的含意（agent conclusion，未引用）

以上證據看下來，DingPOS zh-Hant 指南目前只有手續費一篇（`card-and-mobile-payment-fees`），而「搜尋需求明確、答案穩定、POS 能自然接上」的題目還有好幾個。依「AC 有實際字串 × 痛點強度」排序，候選主題如下：

1. **營業額多少要開發票？小規模營業人、查定課徵、20 萬門檻一次看懂**：AC 有整組門檻問句，官方來源齊全；另含行動支付租稅優惠到 2028 年底這個少人知道的點。
2. **發票作廢還是折讓？開錯、忘記打統編、跳號怎麼處理**：直接接住 `發票 作廢 折 讓 差別`、`收銀機 統編打不出來` 這類症狀句。
3. **收店現金對不上：短溢的常見原因與交班對帳做法**：論壇痛點很強；AC 量小，適合長尾。
4. **從 Excel 庫存表換到 POS：盤點、滯銷品、建檔要準備什麼**：接住 `進銷存excel範本下載` 這群還沒導入 POS 的人，也回應「建檔很麻煩」的恐懼。
5. **POS 月租還是買斷？零售小店的總成本怎麼算（含補助只補訂閱這件事）**：接住 `pos 買斷`、`pos系統政府補助`、`零售pos系統免費`。
6. **沒有刷卡機也能收卡：手機感應收款（台新手付、iPhone 卡緊收）適合誰**：接住 `手機 刷卡收款`、`tap to pay 台灣`；寫之前要先拿到官方或銀行的費率頁。

寫任何一篇之前都要照 `docs/specs/seo-aeo.md` §獲客文章：每個費率與規則附來源和 `checked` 日期；凡是講到 DingPOS 能做什麼，都要先到 `~/Developer/alustudio/DingPOS` 確認。本報告沒有驗證任何 DingPOS 功能。

## Sources

### Kept

**官方／法規**
- [我的E政府：新手創業稅務大小事（115-05-08）](https://www.gov.tw/News_Content_26_597260) — official — 營業稅級距、行動支付租稅優惠
- [財政部賦稅署 2026-03-19](https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=3ee59a0b82a94e35a7cfc684d8e12d0d) — official — 小規模營業人仍得免用統一發票
- [財政部 2026-03-18 小吃店 118 年](https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=6653570854c84a9796ecc0cde59447cd) — official — 政策方向（餐飲，僅作背景）
- [電子發票實施作業要點（115-04-22）](https://law-out.mof.gov.tw/LawContent.aspx?id=FL041411) — official — 字軌、同意紀錄、載具掃描設備
- [統一發票使用辦法（113-12-12）](https://law-out.mof.gov.tw/LawContent.aspx?id=FL006084) — official — 發票種類、§24-1 機器故障
- [電子發票整合服務平台 雲端發票小學堂](https://www.einvoice.nat.gov.tw/ptl007w/1681291699372/menu_2_1691575155673) — official — 48 小時上傳、載具
- [國稅局新聞稿轉載：電子發票存證時限與罰則](https://www.lawtw.com/archives/1218901) — official（轉載）— 2 日／7 日、第 48 條之 2
- [經濟部商業發展署 單店導入方案公告](https://www.aoc.gov.tw/showPublic/793) — official — 補助申請期間
- [中央社：2027 最低工資](https://www.cna.com.tw/news/ahel/202610160269.aspx) — news（引述勞動部公告）— 30,900／205

**商家原話（論壇、社群、訪談）**
- [Dcard 262571225 家裡小店想換新的POS系統](https://www.dcard.tw/f/startup/p/262571225) — forum — 計算機結帳、看錯價、找庫存、建檔恐懼
- [Dcard 258553406 開店前想先搞懂POS該有什麼功能](https://www.dcard.tw/f/startup/p/258553406) — forum — 庫存盤點、餐飲 POS 不適合、報表
- [Dcard 258703477 零售業pos系統 推薦](https://www.dcard.tw/f/startup/p/258703477) — forum — 不要餐飲、應稅免稅
- [Dcard 255036667 POS系統請益](https://www.dcard.tw/f/startup/p/255036667) — forum — 庫存功能、廠商停止服務
- [Dcard 257126220 零售批發 POS／ERP](https://www.dcard.tw/f/startup/p/257126220) — forum — 偏好買斷
- [Dcard 255973309 市集收銀方式](https://www.dcard.tw/f/startup/p/255973309) — forum — 市集收款、零用金、申請門檻
- [Dcard 253450628 後悔衝動創業](https://www.dcard.tw/f/startup/p/253450628) — forum — 攤位費、囤貨焦慮
- [Dcard job 262312670](https://www.dcard.tw/f/job/p/262312670)、[Dcard talk 262577155](https://www.dcard.tw/f/talk/p/262577155)、[Dcard job 255930094](https://www.dcard.tw/f/job/p/255930094/b/3) — forum（員工端）— 收銀短少
- [PTT ServiceInfo 2017](https://www.ptt.cc/bbs/ServiceInfo/M.1504015128.A.834.html) — forum — 盤點頻率
- [PTT About_Life 2010](https://www.ptt.cc/man/About_Life/D5A3/DC64/DDEB/D4D/M.1278782001.A.7CD.html)、[PTT toberich 2014](https://www.ptt.cc/bbs/toberich/M.1403074436.A.F54.html)、[PTT toberich 2024](https://www.ptt.cc/bbs/toberich/M.1710384488.A.D0D.html) — forum — 服飾損耗、寄賣進銷存
- [看雜誌 Chicaca 店主訪談](https://www.watchinese.com/article/2024/27060) — interview — 開發票與勞健保、淡旺季
- [Threads @to.ma.to_oo](https://www.threads.com/@to.ma.to_oo/post/DEPDoTyzVhr)、[Threads @rfayeflower](https://www.threads.com/@rfayeflower/post/C58O5jNvjWT)、[Threads @vivi.lifejourney](https://www.threads.com/@vivi.lifejourney) — social — 寄賣、花店、毛利
- [sysbookmarks 小樹市集](https://sysbookmarks.com/little_tree_market_2025_autumnandwinter/)、[ANarration 市集經驗](https://anarration.tw/hello-market/) — owner blog — 市集現金、標價

**新聞／統計**
- [東森 三大商圈 614 店歇業](https://news.ebc.net.tw/news/living/552639) — news — 空置率、房租
- [TVBS 2025 五千間收攤](https://news.tvbs.com.tw/money/3147234) — news — 公司解散數
- [udn 實體店倒閉是因為景氣不好？](https://house.udn.com/house/story/123589/9454618) — column — 成本不變收入不穩
- [TVBS 花室收攤](https://news.tvbs.com.tw/entertainment/music/3116433) — news — 找不到店員
- [MoneyDJ 經濟部零售營業額](https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=61a7361c-411c-4893-91b4-1a6638cca272) — statistics — 零售成長

**事務所／比較文／廠商（只看用語，不當證據）**
- [安博力 營業稅怎麼報](https://aabore.com/blog/articles/business-tax-filing-small-business.php)、[Eric CPA Notes](https://ericcpa.co/b2binvoice/) — practitioner
- [SoftPick 金流手續費比較](https://softpick.com.tw/guide/payment-fees-2026)、[bossv 行動支付手續費](https://www.bossv.com.tw/mobile-payment-fee-comparison/) — editorial／vendor
- [Reservalue](https://reservalue.net/zh/blog/tap-to-pay-on-iphone)、[點點全球](https://www.dotdot.cc/blog/iphone-tap-to-pay-merchant) — vendor — 手機感應收款
- [metabiz 收銀與發票](https://metabiz.one/zh-tw/insights/topics/pos-checkout-invoice)、[metabiz 雲市集結束](https://metabiz.one/zh-tw/archive/taiwan-tcloud-pos-kiosk-subsidy-guide-2026) — vendor
- [OEN](https://oen.tw/news/3Hm6VNusEm6yHySg1RisXc97xN0)、[Simpos 文創選物](https://www.simpos.com.tw/industry/retail/cultural-creative)、[PonPonPet](https://www.ponponpet.com/pet-retail-pos)、[BOO-POS](https://boo.zinerstudio.com/)、[Lamxo](https://lamxo.com/zh-TW/blog/store-debt-payment-into-shift)、[jajly](https://jajly.com/blog/line-coupon-reward-card)、[JRM](https://www.jrm.tw/search_engine_optimization/google-business-reviews-guide/)、[vocus 古著](https://vocus.cc/article/6a2d839cfd8978000120a7a3) — vendor／agency

### Dropped
- 杭州、縣城小店報導與「小攤快收」等大陸內容 — 非台灣市場與用語
- 香港文具店、通訊配件店報導，Wonder POS、EPS — 香港市場
- Damazy「每年 1.5 萬家小店倒閉、60% 現金流斷裂」 — 數字無來源
- Google Trends 頁面 — 沒有可用的台灣資料
- 2012–2013 年 PTT 柑仔店懷舊轉載文 — 過時、沒有經營細節
- `擺攤`、`日結`、`雜貨店`、`交班`、`寄賣貨便` 等 autocomplete — 被小說、求職、護理、電商出貨的結果淹沒

## Gaps

- **沒有搜尋量**：本報告只能證明「有人搜」，不能比較量的大小。下一步用 Google Ads Keyword Planner（台灣、繁中）查上面各表的 AC 字串，或從 GSC `sc-domain:alu-studio.com` 看 DingPOS zh-Hant 頁面已經有曝光的查詢。
- **People Also Ask 沒有擷取**，相關搜尋也沒有。
- **文具店、3C 配件行沒有台灣店主的聲音**；服飾店只有 10 年以上的舊文。這些店主多半在 IG、Facebook 社團、YouTube 發聲，本次的搜尋工具搆不到。
- **交班、賒帳、效期、寵物、美妝**的痛點只有廠商說法，缺少零售店主的第一手證據。
- **未經官方確認**：全支付實體店費率、iPhone 卡緊收在台灣的上線日與銀行名單、單店導入申請須知原文、「不可抗力 3 日內補正」的規定。
- 2010–2014 年的 PTT 內容（損耗、換貨濫用）只能看出方向；現行情況未驗證。
