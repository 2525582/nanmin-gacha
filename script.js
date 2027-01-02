"use strict";
/* 難民キャラガチャ — 無料で無限に引けるガチャ
キャラデータ：ふわりキャラ図鑑の名前・作者・性別のみを使用。
img は図鑑のアイコン画像（images/char-番号.jpg）。
PixAIプロンプトは誰の分も表示しない。全員「図鑑で紹介を見る」ボタンで図鑑へ案内する。
CHARACTERS は1人1行 { name, author, gender, img} 形式を維持すること
（日次自動追加ジョブが末尾に1行足す運用のため。tools/AUTO_UPDATE.md 参照）。 */
const ATLAS_URL = "https://oshimai-darake.github.io/fuwari-tsumugi/index.html#/";
const SAVE_KEY = "nanminGachaV1";

const CHARACTERS = [
  { name: "神崎柴人", author: "白米", gender: "男性", img: "images/char-000.jpg", atlasId: "53d85b15-9422-4491-96cb-fb649a1c41b1" },
  { name: "紫ノ宮透花", author: "残機", gender: "女性", img: "images/char-001.jpg", atlasId: "327b05f7-f104-4af1-b152-efddd7ac8065" },
  { name: "猪谷カナメ", author: "西陣織", gender: "無性", img: "images/char-002.jpg", atlasId: "440128ad-67c2-4422-ad20-f05994f63b73" },
  { name: "黒峰友都", author: "花粉症", gender: "男性", img: "images/char-003.jpg", atlasId: "00efe095-7191-41fc-829a-dc040829999f" },
  { name: "穂高", author: "ヒカリ", gender: "男性", img: "images/char-004.jpg", atlasId: "deb53dfc-aa58-41e2-a4b6-e5600a743fe9" },
  { name: "ネロ", author: "ものもの汰", gender: "男性", img: "images/char-005.jpg", atlasId: "5fd485f1-b941-41b4-a7b1-61ed5be52200" },
  { name: "小鳥遊日和", author: "ぱんだ", gender: "女性", img: "images/char-006.jpg", atlasId: "b5e7a5d8-2a4d-4455-871f-b8b22ea43ec3" },
  { name: "小鳥遊夕", author: "ぱんだ", gender: "女性", img: "images/char-007.jpg", atlasId: "5d6155ab-bd46-4768-afbf-808f5c03fcee" },
  { name: "雷霆黒瀬", author: "残機", gender: "男性", img: "images/char-008.jpg", atlasId: "552630f5-f083-4796-ba51-4553af27bbd2" },
  { name: "羅兎", author: "烏龍茶", gender: "不明", img: "images/char-009.jpg", atlasId: "7a108552-a0ba-4511-a2cd-9d67beb881bf" },
  { name: "ヤツリ", author: "残機", gender: "女性", img: "images/char-010.jpg", atlasId: "d5a82661-db9d-4619-9de2-1c3da7cf70f9" },
  { name: "テンマ", author: "見つけた", gender: "男性", img: "images/char-011.jpg", atlasId: "486cd907-aacf-4b1c-9370-89433b8482b5" },
  { name: "シンハイ", author: "サクラサク", gender: "男性", img: "images/char-012.jpg", atlasId: "c36196f9-b91b-4cda-9328-f669fb4603ba" },
  { name: "御玉漆荼", author: "さにむさん", gender: "無性", img: "images/char-013.jpg", atlasId: "da151f98-ec45-4d23-a4a3-8e00fc635443" },
  { name: "名板朱鷺", author: "西陣織", gender: "男性", img: "images/char-014.jpg", atlasId: "862b8d25-cc36-475a-9121-d1e21c84b9d4" },
  { name: "神琴", author: "おれうなぎ食いてえ", gender: "男性", img: "images/char-015.jpg", atlasId: "9eb97fee-621f-470c-9bee-630e59cb1987" },
  { name: "シャッテ・ガトーブラン", author: "ヨソロー", gender: "無性", img: "images/char-016.jpg", atlasId: "19f1045f-cd89-40e3-869e-c2722365707e" },
  { name: "陳景行", author: "ヒカリ", gender: "男性", img: "images/char-017.jpg", atlasId: "c27cda30-e127-420b-a57e-2809bb07723d" },
  { name: "陳浩然", author: "ヒカリ", gender: "男性", img: "images/char-018.jpg", atlasId: "0ce0f9b2-ce51-46b0-9629-a0a556b86142" },
  { name: "王鋼牙", author: "残機", gender: "男性", img: "images/char-019.jpg", atlasId: "ce21f9df-37eb-44d5-9c45-438e7f7cba72" },
  { name: "アリス", author: "ぱんだ", gender: "女性", img: "images/char-020.jpg", atlasId: "0e37bd77-41f3-41be-8c27-79a47e52220a" },
  { name: "仮名2025", author: "ぱんだ", gender: "不明", img: "images/char-021.jpg", atlasId: "628399a2-cbec-4b36-8d98-cd16c37451aa" },
  { name: "白清瑶", author: "めると", gender: "女性", img: "images/char-022.jpg", atlasId: "4f4af939-d285-4274-ba0f-be9de82054a5" },
  { name: "白清玄", author: "めると", gender: "男性", img: "images/char-023.jpg", atlasId: "5c8f4855-efbd-474b-95a4-dd4b689fc529" },
  { name: "灰音ねう", author: "花粉症", gender: "無性", img: "images/char-024.jpg", atlasId: "515e49d1-3563-4015-b277-f89cce49510d" },
  { name: "皇帝", author: "ムー", gender: "男性", img: "images/char-025.jpg", atlasId: "c8338888-d884-49cc-85ed-60b1b5cfff43" },
  { name: "燦", author: "ものもの汰", gender: "男性", img: "images/char-026.jpg", atlasId: "78df92c9-c18a-479b-a99f-90c03e45d76c" },
  { name: "マシロ", author: "ものもの汰", gender: "女性", img: "images/char-027.jpg", atlasId: "4ecb5b33-5a4c-4945-9624-a7af07c32fc3" },
  { name: "カペラ", author: "さにむさん", gender: "不明", img: "images/char-028.jpg", atlasId: "ac282a6d-e558-4420-b703-ffb85cc49730" },
  { name: "ヨモギ", author: "ヨソロー", gender: "男性", img: "images/char-029.jpg", atlasId: "37e6fbac-90dd-4078-8a42-1ed043d7aaf5" },
  { name: "ハティ・バレンタイン", author: "おしまいだらけ！", gender: "女性", img: "images/char-030.jpg", atlasId: "d7027790-c609-4fce-9145-9f6ccd7eb432" },
  { name: "李美霞", author: "残機", gender: "女性", img: "images/char-031.jpg", atlasId: "ef5254f5-a20c-4f8c-9531-fc94983065b3" },
  { name: "麗華", author: "おれうなぎ食いてえ", gender: "無性", img: "images/char-032.jpg", atlasId: "874c8c60-73a6-4bf4-a299-976e38d4b5f3" },
  { name: "淡白瓏", author: "是が非", gender: "女性", img: "images/char-033.jpg", atlasId: "5869a638-75e4-4df9-a9d0-29c3b8921531" },
  { name: "央亜蘭", author: "西陣織", gender: "男性", img: "images/char-034.jpg", atlasId: "d868dded-b327-4700-89ee-e0bb5b0c5717" },
  { name: "ミィ", author: "ものもの汰", gender: "女性", img: "images/char-035.jpg", atlasId: "17cccff7-9404-4b4b-bf65-497b6cb715c7" },
  { name: "流彼", author: "おしまいだらけ！", gender: "女性", img: "images/char-036.jpg", atlasId: "e67e1623-1938-4770-8f28-d0b0d489d247" },
  { name: "セフィリオ", author: "ものもの汰", gender: "男性", img: "images/char-037.jpg", atlasId: "f05c0a35-0a3f-4343-b84c-f4a7983b145d" },
  { name: "ゼロ", author: "ムー", gender: "無性", img: "images/char-038.jpg", atlasId: "62b24333-301c-4db0-a53a-8d9507abe392" },
  { name: "エン", author: "ものもの汰", gender: "女性", img: "images/char-039.jpg", atlasId: "cc874ca7-7427-4715-8ab1-1254b675d298" },
  { name: "ステラ・アーチェル", author: "残機", gender: "女性", img: "images/char-040.jpg", atlasId: "ba393c86-323e-49f1-aabf-d5d6234d3026" },
  { name: "オーレリア・クロス", author: "ヒカリ", gender: "男性", img: "images/char-041.jpg", atlasId: "62017ba0-3515-4bfe-a80e-f1b45e9d2713" },
  { name: "西園寺詩織", author: "ぱんだ", gender: "女性", img: "images/char-042.jpg", atlasId: "37d9c94a-14cf-48f7-a149-263690539fdb" },
  { name: "柳璃蛇", author: "是が非", gender: "男性", img: "images/char-043.jpg", atlasId: "0d20b85b-7f54-4c98-8f50-91719335dc0a" },
  { name: "花崎愛留", author: "めると", gender: "男性", img: "images/char-044.jpg", atlasId: "72bd6356-ee3a-4c95-a92d-a3fb1abed4bf" },
  { name: "郭紫華", author: "ゆんゆん", gender: "女性", img: "images/char-045.jpg", atlasId: "e6108d37-7668-4e49-80ef-8852902966a6" },
  { name: "華園棘薔薇", author: "ぱんだ", gender: "男性", img: "images/char-046.jpg", atlasId: "de545588-ac36-45ae-b7b0-5846c5419a1e" },
  { name: "アラン", author: "残機", gender: "女性", img: "images/char-047.jpg", atlasId: "648d9a5f-7ec9-4682-bd07-05587d65a01d" },
  { name: "天子", author: "ヒカリ", gender: "男性", img: "images/char-048.jpg", atlasId: "3f598a38-379f-417e-9d08-296a8539de8c" },
  { name: "櫻花", author: "サクラサク", gender: "女性", img: "images/char-049.jpg", atlasId: "743cea9c-d4b3-442b-b1e0-386954f1cbf8" },
  { name: "本郷正義", author: "ムー", gender: "男性", img: "images/char-050.jpg", atlasId: "d254e9b5-3f36-4baa-b452-b55285f96023" },
  { name: "梶原奏翔", author: "西陣織", gender: "男性", img: "images/char-051.jpg", atlasId: "2c844120-b62f-4bb6-9888-e48db2ff56b2" },
  { name: "ヴィル", author: "ヒカリ", gender: "男性", img: "images/char-052.jpg", atlasId: "28866fde-bcf3-4f32-a929-612951e3a748" },
  { name: "セラクス・アーティウム", author: "是が非", gender: "男性", img: "images/char-053.jpg", atlasId: "8b0c0837-c324-4dad-bffe-1ea8b53c77f3" },
  { name: "フィクス・アイデルハイド", author: "是が非", gender: "女性", img: "images/char-054.jpg", atlasId: "b38b2cc9-d582-4293-9797-4f7f00103c64" },
  { name: "リルル", author: "おしまいだらけ！", gender: "女性", img: "images/char-055.jpg", atlasId: "c439516d-244b-4ad1-883e-d89908fe9553" },
  { name: "胡蝶", author: "おしまいだらけ！", gender: "無性", img: "images/char-056.jpg", atlasId: "e825c819-7b0f-41c1-98af-1697483ab81d" },
  { name: "ものもの汰", author: "ものもの汰", gender: "女性", img: "images/char-057.jpg", atlasId: "55b6b789-5fdc-4368-b491-8897221d9b14" },
  { name: "氷雨シウ", author: "おしまいだらけ！", gender: "男性", img: "images/char-058.jpg", atlasId: "65a08ffd-b9c6-443e-8315-92f781071961" },
  { name: "さにむ", author: "さにむさん", gender: "女性", img: "images/char-059.jpg", atlasId: "0ad55e96-1f96-4565-ad08-8818e6c54daa" },
  { name: "塘坂蒿", author: "さにむさん", gender: "男性", img: "images/char-060.jpg", atlasId: "1ec164ff-de9c-434b-be61-e97b8b634d96" },
  { name: "永眠スヤ", author: "残機", gender: "女性", img: "images/char-061.jpg", atlasId: "fea01056-b9fe-451c-8899-9a437ab3c5f4" },
  { name: "阿村悠", author: "さにむさん", gender: "男性", img: "images/char-062.jpg", atlasId: "e8548693-9c7c-40a2-929d-b602c5d8b8d1" },
  { name: "アムドゥキアス", author: "さにむさん", gender: "男性", img: "images/char-063.jpg", atlasId: "af592628-229a-4cd8-90b5-a66208112c4a" },
  { name: "梶原隼人", author: "西陣織", gender: "男性", img: "images/char-064.jpg", atlasId: "4edc7123-7f9e-43ff-a246-cfbc1681fdef" },
  { name: "梶原遥斗", author: "西陣織", gender: "男性", img: "images/char-065.jpg", atlasId: "d322e1e6-3ccd-45a9-8e6c-5d2af6bbe374" },
  { name: "シャリー・マーシャ", author: "残機", gender: "女性", img: "images/char-066.jpg", atlasId: "0f16014f-bc4b-4088-b93d-f54c9175c3af" },
  { name: "マリアリリス・ベル・フォンテーヌ", author: "残機", gender: "女性", img: "images/char-067.jpg", atlasId: "37d86731-77eb-4d77-9db8-9c029c6322a6" },
  { name: "ムンネ", author: "さにむさん", gender: "その他", img: "images/char-068.jpg", atlasId: "851273db-f74f-4832-a084-3b71c70b52aa" },
  { name: "無名", author: "ヨソロー", gender: "無性", img: "images/char-069.jpg", atlasId: "d62f5576-17ca-4bb1-acaf-2eaed251a528" },
  { name: "永眠スイ", author: "彗月", gender: "女性", img: "images/char-070.jpg", atlasId: "1f32dc41-5e7c-4aa6-b2d9-6f36099b1dbc" },
  { name: "狼矢ソーカ", author: "おしまいだらけ！", gender: "男性", img: "images/char-071.jpg", atlasId: "0612add9-cac2-43cb-a35d-8cf2d4e0d210" },
  { name: "イデア", author: "ゆんゆん", gender: "女性", img: "images/char-072.jpg", atlasId: "b6dd1f22-d70e-45a0-b6a3-95ae8d6f76a8" },
  { name: "甘愚ろあ", author: "解剖ガール", gender: "男性", img: "images/char-073.jpg", atlasId: "65926ffd-9c82-4fed-bf0b-3132885bda04" },
  { name: "アカリ", author: "ヒカリ", gender: "女性", img: "images/char-074.jpg", atlasId: "367a513f-0425-40d7-bede-5d4721f1ef43" },
  { name: "レスティラ・レリクウィア", author: "是が非", gender: "女性", img: "images/char-075.jpg", atlasId: "8e78fc31-78d2-4ef2-a66f-0a07c8f1ea45" },
  { name: "苏辰宇", author: "残機", gender: "男性", img: "images/char-076.jpg", atlasId: "d07f71a9-a393-4ec1-b3c3-93f900b85785" },
  { name: "影月トワ", author: "残機", gender: "男性", img: "images/char-077.jpg", atlasId: "5fde37cd-466f-405c-a3de-af595ad570aa" },
  { name: "エリア", author: "おしまいだらけ！", gender: "女性", img: "images/char-078.jpg", atlasId: "43381dba-e15b-441b-910c-9f061d33bc68" },
  { name: "フィアー・アングライフェン", author: "是が非", gender: "男性", img: "images/char-079.jpg", atlasId: "4d73eef8-f35c-4e4b-ba8e-53b31c60dcf5" },
  { name: "黒瀬", author: "残機", gender: "男性", img: "images/char-080.jpg", atlasId: "0c3037df-9f55-4a26-b602-3c920b8be591" },
  { name: "マテ", author: "おしまいだらけ！", gender: "女性", img: "images/char-081.jpg", atlasId: "1740a90a-6af7-4678-810c-60f22f5e4fb2" },
  { name: "ライオット・ヴァレンタイン", author: "ゆんゆん", gender: "男性", img: "images/char-082.jpg", atlasId: "a45235b2-29c8-4db7-851c-1db3666ceb1a" },
  { name: "インホァ", author: "サクラサク", gender: "女性", img: "images/char-083.jpg", atlasId: "a209a7e7-90e1-4e2b-9327-ca2c3fbaf5d8" },
  { name: "りな", author: "おしまいだらけ！", gender: "女性", img: "images/char-084.jpg", atlasId: "80d0fe83-1365-44c4-aeca-49de71230cc9" },
  { name: "ミュータンテリカル", author: "おしまいだらけ！", gender: "女性", img: "images/char-085.jpg", atlasId: "cdfc199e-e29d-4197-b8d3-26acc0d84184" },
  { name: "メドゥアロ", author: "おしまいだらけ！", gender: "女性", img: "images/char-086.jpg", atlasId: "3712f299-1e27-496d-99b4-dda9ada8d240" },
  { name: "フォーチュンクラバ", author: "おしまいだらけ！", gender: "女性", img: "images/char-087.jpg", atlasId: "f0792b8e-754c-44d0-9d37-6a41d5872abc" },
  { name: "オキナ", author: "おしまいだらけ！", gender: "女性", img: "images/char-088.jpg", atlasId: "a1a37760-bf01-455c-a6f1-aa9fb650efc9" },
  { name: "セレナ・カーリン", author: "烏龍茶", gender: "女性", img: "images/char-089.jpg", atlasId: "4c2626d6-170c-4129-ad94-e2a46563219e" },
  { name: "ノア・アルゼイン", author: "花粉症", gender: "男性", img: "images/char-090.jpg", atlasId: "c2c989c5-013d-4304-8016-a75b9c8a4df7" },
  { name: "ルベドラルゴン", author: "おしまいだらけ！", gender: "男性", img: "images/char-091.jpg", atlasId: "de739a46-5d9a-4965-bdcf-34c551a135f3" },
  { name: "ルミリス・アラル", author: "是が非", gender: "女性", img: "images/char-092.jpg", atlasId: "cd025f41-b512-4ae8-899d-579d48289568" },
  { name: "ルシアン・ヴァロア", author: "ファルファッレ", gender: "男性", img: "images/char-093.jpg", atlasId: "26145a0d-e35e-4ba1-aba4-43e4716b2f28" },
  { name: "懸糸", author: "さにむさん", gender: "男性", img: "images/char-094.jpg", atlasId: "40a469bd-3893-4e23-a8a4-9cdf22bbb5f1" },
  { name: "アイネ", author: "おしまいだらけ！", gender: "女性", img: "images/char-095.jpg", atlasId: "6354bb49-3be8-42e1-a5c7-e255c03ae2fe" },
  { name: "フェン", author: "おしまいだらけ！", gender: "女性", img: "images/char-096.jpg", atlasId: "0667d025-c0f5-4c7b-83d7-3be9c38ef75a" },
  { name: "ネオ", author: "残機", gender: "男性", img: "images/char-097.jpg", atlasId: "5a0d7fb7-842b-4b30-9d85-765f19d927c7" },
  { name: "ダークグラトニー", author: "おしまいだらけ！", gender: "女性", img: "images/char-098.jpg", atlasId: "833bf9de-55f6-4e78-9c72-2820760831ed" },
  { name: "イイズナ", author: "ヒガン 303.2", gender: "男性", img: "images/char-099.jpg", atlasId: "7b3e65b2-1e9f-4691-916e-342831c67090" },
  { name: "スパークアンバー", author: "おしまいだらけ！", gender: "男性", img: "images/char-100.jpg", atlasId: "2211ea39-bb6e-418d-957b-0f7e37fe05ed" },
  { name: "優來", author: "さにむさん", gender: "男性", img: "images/char-101.jpg", atlasId: "57aab916-ebbc-49bf-8cd4-5f50e1c59c6f" },
  { name: "ラストライト・パレード", author: "ゆんゆん", gender: "女性", img: "images/char-102.jpg", atlasId: "73d63ac8-956e-469a-9546-abd24bfa5cfa" },
  { name: "ヘライロ", author: "ゆんゆん", gender: "男性", img: "images/char-103.jpg", atlasId: "85e3809c-92ee-4d5e-84da-86f8304ebf73" },
  { name: "タナカ", author: "ヒカリ", gender: "男性", img: "images/char-104.jpg", atlasId: "338d46bb-e47b-40f1-8ed5-46f6931b00da" },
  { name: "珌", author: "さつき", gender: "男性", img: "images/char-105.jpg", atlasId: "24228472-03fa-4e5a-a02d-f7109ebebd81" },
  { name: "柚", author: "さつき", gender: "男性", img: "images/char-106.jpg", atlasId: "39f4f11b-c031-4f38-8de9-531dff3ccd88" },
  { name: "縁", author: "さつき", gender: "男性", img: "images/char-107.jpg", atlasId: "a51bfb7d-8da9-4c8e-b941-7ce2db1dce9f" },
  { name: "ラグシャ", author: "さにむさん", gender: "男性", img: "images/char-108.jpg", atlasId: "9a98c122-f9f5-4a94-906f-3b16f3731ebf" },
  { name: "彗", author: "さつき", gender: "男性", img: "images/char-109.jpg", atlasId: "05af54e5-388a-4f8e-ac35-79cd5b8cfa05" },
  { name: "結愛", author: "ものもの汰", gender: "女性", img: "images/char-110.jpg", atlasId: "9636225d-a4ef-4f6b-a6cd-c41d00f1a719" },
  { name: "アルベルト・ゲヘナ", author: "おしまいだらけ！", gender: "女性", img: "images/char-111.jpg", atlasId: "3de8dccd-2eb4-4616-b002-1f631171dffa" },
  { name: "レミ", author: "白米", gender: "男性", img: "images/char-112.jpg", atlasId: "600c9b9f-ab6c-4043-90c7-0d92b287610a" },
  { name: "小雪", author: "烏龍茶", gender: "女性", img: "images/char-113.jpg", atlasId: "f3f3cf4e-4c49-46ae-aa5c-076b36d9ba24" },
  { name: "霜禍", author: "サクラサク", gender: "男性", img: "images/char-114.jpg", atlasId: "62997ce1-cb6d-44f3-8d49-b20951aeedc1" },
  { name: "家島風飛", author: "さにむさん", gender: "男性", img: "images/char-115.jpg", atlasId: "09c7b178-ccbb-438e-9b34-45147c47598d" },
  { name: "エルフィーナ", author: "おしまいだらけ！", gender: "女性", img: "images/char-116.jpg", atlasId: "f7a124c7-c8d6-4021-8e90-8792a46f9868" },
  { name: "レイシャ・ウィラス", author: "残機", gender: "男性", img: "images/char-117.jpg", atlasId: "30db5a5c-a20b-49aa-a115-5d29c7095b0e" },
  { name: "Rt", author: "横木 零", gender: "女性", img: "images/char-118.jpg", atlasId: "09c161e5-24f0-4837-8605-87a06f7811bf" },
  { name: "ヴェルク", author: "かたつむり", gender: "男性", img: "images/char-119.jpg", atlasId: "2b6fd604-112f-43f8-ad3a-b020495db347" },
  { name: "眠ヶ谷眠夢", author: "幽眠", gender: "女性", img: "images/char-120.jpg", atlasId: "0db4b458-26b7-439d-bfbe-2ed79359c04f" },
  { name: "藤田晴音", author: "ムー", gender: "男性", img: "images/char-121.jpg", atlasId: "ff1eb4b9-5850-495c-995b-64f728af4d91" },
  { name: "西園寺たけし", author: "ムー", gender: "男性", img: "images/char-122.jpg", atlasId: "61c8bcb3-4747-4a64-8f84-82d8f4b4ce27" },
  { name: "田中冷夜", author: "ムー", gender: "男性", img: "images/char-123.jpg", atlasId: "23ea24d3-6ea0-40e7-afed-306e9a9386ff" },
  { name: "手絡結布", author: "ファルファッレ", gender: "男性", img: "images/char-124.jpg", atlasId: "fe73e2a3-dd5a-4617-b391-a559a131c9bf" },
  { name: "棺ヶ谷幽", author: "幽眠", gender: "男性", img: "images/char-125.jpg", atlasId: "aadab917-2f70-49cb-8ad4-c44366f03b36" },
  { name: "ファル", author: "ファルファッレ", gender: "女性", img: "images/char-126.jpg", atlasId: "aba789c5-dc61-4de4-89b8-1b4b59909d14" },
  { name: "横木零", author: "横木 零", gender: "その他", img: "images/char-127.jpg", atlasId: "826cb9c8-032f-4986-a18c-5de05655f806" },
  { name: "ロンヤオ", author: "サクラサク", gender: "男性", img: "images/char-128.jpg", atlasId: "4b3888b8-1488-4e49-839c-ee536128eac5" },
  { name: "ラルカゼル･ベーダ", author: "横木 零", gender: "男性", img: "images/char-129.jpg", atlasId: "5373e6dc-94b4-4d79-912c-a93cf8d8937f" },
  { name: "カーヌオ", author: "サクラサク", gender: "男性", img: "images/char-130.jpg", atlasId: "04d845c2-3ccc-4084-849b-5c552cc0241d" },
  { name: "雷霆白那", author: "梓咲", gender: "女性", img: "images/char-131.jpg", atlasId: "95e552e3-029c-453b-a197-1e050a0d34d2" },
  { name: "汀 和桜", author: "横木 零", gender: "女性", img: "images/char-132.jpg", atlasId: "cf7713ef-a4ae-45bb-99a5-2d2aee3ec180" },
  { name: "胡桃 転麻", author: "横木 零", gender: "女性", img: "images/char-133.jpg", atlasId: "a6b40132-1dcd-41af-ac30-bc700b092c0a" },
  { name: "オグリレイ", author: "ヒカリ", gender: "男性", img: "images/char-134.jpg", atlasId: "21f0ee26-d09c-4b75-9208-c1161b493200" },
  { name: "アズラ・グレイ", author: "ヒカリ", gender: "男性", img: "images/char-135.jpg", atlasId: "face0e9f-e610-48e4-8739-df97124cb977" },
  { name: "ローズ", author: "残機", gender: "女性", img: "images/char-136.jpg", atlasId: "a31716f8-cbbe-4baa-b950-88ca5622ef52" },
  { name: "リリィ・バートリ", author: "西陣織", gender: "女性", img: "images/char-137.jpg", atlasId: "fe96822c-0b9f-4ef7-ba19-4108c587bb09" },
  { name: "夢喰 れむ", author: "花粉症", gender: "女性", img: "images/char-138.jpg", atlasId: "5b497360-b8ea-4f9a-8eb8-30c5592196e5" },
  { name: "グルリ", author: "ムー", gender: "男性", img: "images/char-139.jpg", atlasId: "0d499c5e-b1ff-43d9-9eb4-1adfd4dd2851" },
  { name: "酒呑 穂月", author: "幽眠", gender: "男性", img: "images/char-140.jpg", atlasId: "3bfc9f7d-a604-4649-976a-f2e30244de1c" },
  { name: "酒呑 桜灯", author: "幽眠", gender: "男性", img: "images/char-141.jpg", atlasId: "6564656b-bbad-4dab-8668-f69e58310c9e" },
  { name: "ノイ", author: "わん公", gender: "男性", img: "images/char-142.jpg", atlasId: "b414fc8f-1970-4f22-862c-2faa73da7467" },
  { name: "ミエル", author: "わん公", gender: "男性", img: "images/char-143.jpg", atlasId: "99e13195-e1e2-4767-8db5-45863c134b76" },
  { name: "横木 苅或", author: "横木 零", gender: "男性", img: "images/char-144.jpg", atlasId: "7c4ea9e2-b7d8-4137-b919-25f97e7d87c4" },
  { name: "コスミレティア･ソフィルシート", author: "横木 零", gender: "女性", img: "images/char-145.jpg", atlasId: "33d80c82-7737-4357-9af8-9bfd7a21b042" },
  { name: "セルヴ", author: "かたつむり", gender: "男性", img: "images/char-146.jpg", atlasId: "8f20ea98-b585-4671-8379-32d80c67b382" },
  { name: "ヴェノ", author: "かたつむり", gender: "男性", img: "images/char-147.jpg", atlasId: "2ecbd30f-8dea-481a-9a2e-b12d2dc42e5f" },
  { name: "胡 珊珊", author: "さにむさん", gender: "女性", img: "images/char-148.jpg", atlasId: "73675c23-b633-4834-b2bc-47cb0bb7b2e0" },
  { name: "百鬼 酒呑丸", author: "残機", gender: "男性", img: "images/char-149.jpg", atlasId: "5ed6d0cf-0579-45e8-849a-1884e9407653" },
  { name: "トルシュ･ルーク", author: "めると", gender: "男性", img: "images/char-150.jpg", atlasId: "dadb3c6a-35b3-4d7c-ab7e-aa3168442c71" },
  { name: "冥賀 寧音", author: "横木 零", gender: "女性", img: "images/char-151.jpg", atlasId: "1bb55c30-493d-4af1-ab0c-cabaeeef5a2b" },
  { name: "夜凪", author: "さにむさん", gender: "男性", img: "images/char-152.jpg", atlasId: "e2d71544-0844-4b51-9314-b7a81156a585" },
  { name: "家島 燐灯", author: "さにむさん", gender: "男性", img: "images/char-153.jpg", atlasId: "398efb5c-f137-40df-8b60-cc5f6af5c83d" },
  { name: "カタナ", author: "残機", gender: "男性", img: "images/char-154.jpg", atlasId: "50848ae4-d335-4ef2-b696-c677afb0643d" },
  { name: "ミヤ", author: "ものもの汰", gender: "女性", img: "images/char-155.jpg", atlasId: "29be4a75-9016-413f-a0be-1b020438a3de" },
  { name: "ルナ", author: "ものもの汰", gender: "女性", img: "images/char-156.jpg", atlasId: "cc8821b3-d5e3-42f8-a95b-940986ab9f03" },
  { name: "タフ", author: "ゆんゆん", gender: "男性", img: "images/char-157.jpg", atlasId: "2160b12a-57c6-4f18-80df-0dd5282aca61" },
  { name: "ファクト・オブ・ライフ", author: "ゆんゆん", gender: "男性", img: "images/char-158.jpg", atlasId: "8f221574-9908-4b6f-af9b-d26710d8c716" },
  { name: "トラスト・ゼロ", author: "ゆんゆん", gender: "男性", img: "images/char-159.jpg", atlasId: "b8894148-1942-4d23-aa45-d617ec5bfead" },
  { name: "浅田 椿", author: "サクラサク", gender: "女性", img: "images/char-160.jpg", atlasId: "8217f8a7-f2e0-4516-a38d-128ea790bb21" },
  { name: "ラルゴ", author: "ファルファッレ", gender: "男性", img: "images/char-161.jpg", atlasId: "db37cccb-68b2-4d6c-8293-0af8897d6f46" },
  { name: "ヴィーヴォ", author: "ファルファッレ", gender: "男性", img: "images/char-162.jpg", atlasId: "ea78dedf-c594-4b56-805f-71a213f2247b" },
  { name: "グラーヴェ", author: "ファルファッレ", gender: "女性", img: "images/char-163.jpg", atlasId: "27e4d443-bdf1-4c49-84a1-53f3ece5e03a" },
  { name: "相楽 龍司", author: "さにむさん", gender: "男性", img: "images/char-164.jpg", atlasId: "98293e6b-81e1-4e17-a98e-f91ca8b622f0" },
  { name: "エリファス・ユルハ", author: "さにむさん", gender: "男性", img: "images/char-165.jpg", atlasId: "3331e20a-1c26-4cef-948f-db292204c45f" },
  { name: "ヴェルミーネ", author: "ムー", gender: "無性", img: "images/char-166.jpg", atlasId: "34282d5a-5bda-42b3-a3b1-573efa6b658e" },
  { name: "リエル", author: "ものもの汰", gender: "男性", img: "images/char-167.jpg", atlasId: "ece84a64-a604-4125-a875-2e5e6c72a1f8" },
  { name: "ノエル", author: "ものもの汰", gender: "女性", img: "images/char-168.jpg", atlasId: "8564a1f1-9674-4502-9080-539fa666a598" },
  { name: "София Николаевна Орлова", author: "さびな", gender: "女性", img: "images/char-169.jpg", atlasId: "4c87a4dd-824a-402d-beb5-0e6f10363d2d" },
  { name: "五十嵐 龍騎", author: "残機", gender: "男性", img: "images/char-170.jpg", atlasId: "37fb9ba8-eaea-4758-9174-6c68b8bc153b" },
  { name: "ジエ", author: "白米", gender: "男性", img: "images/char-171.jpg", atlasId: "e9af8d63-d6b4-4f79-8a78-2b78e6d24799" },
  { name: "御影", author: "おれうなぎ食いてえ", gender: "女性", img: "images/char-172.jpg", atlasId: "fa163a7a-242d-4786-8fe7-7a71ca1c58d1" },
  { name: "趙 冥琳", author: "幽眠", gender: "男性", img: "images/char-173.jpg", atlasId: "08dfe093-8495-4e4f-83d2-bc42fb379bf1" },
  { name: "ヴィトリオル･アトモア", author: "横木 零", gender: "男性", img: "images/char-174.jpg", atlasId: "8053b586-dfd5-4914-9770-2b6371923deb" },
  { name: "蓮水翠", author: "まにゃ", gender: "女性", img: "images/char-175.jpg", atlasId: "1078777e-de91-43d9-80c6-bd695ca89ded" },
  { name: "リリス", author: "まにゃ", gender: "女性", img: "images/char-176.jpg", atlasId: "a947691e-bcd2-4a6d-945d-e216b3ffb81b" },
  { name: "泉まりあ", author: "maria", gender: "女性", img: "images/char-177.jpg", atlasId: "81c0ab85-3e3e-45f4-bc4d-484bdb562d9b" },
  { name: "泉まり", author: "maria", gender: "男性", img: "images/char-178.jpg", atlasId: "0a2dae29-fd1f-4ab1-98d6-898c0787f1cb" },
  { name: "墨", author: "burium", gender: "男性", img: "images/char-179.jpg", atlasId: "fdfc2e33-8d6b-4c20-91e0-40f0f351546b" },
  { name: "緋炎", author: "ヒカリ", gender: "男性", img: "images/char-180.jpg", atlasId: "740e076a-dfd5-4c35-afcd-b913d72bb72f" },
  { name: "こん吉", author: "ヨソロー", gender: "男性", img: "images/char-181.jpg", atlasId: "33e7bd03-395f-43d0-9ef9-c34091cb5ef8" },
  { name: "狸塚 景虎", author: "めると", gender: "男性", img: "images/char-182.jpg", atlasId: "2a6469ae-1ecf-40ea-b284-2f45595016b0" },
  { name: "ヴァルゼン", author: "わん公", gender: "男性", img: "images/char-183.jpg", atlasId: "33528763-e286-4c10-b098-1bb8ca881471" },
  { name: "水瀬", author: "水瀬", gender: "女性", img: "images/char-184.jpg", atlasId: "325fd257-7e65-4bcd-8fd7-a6b362ca5e1a" },
  { name: "羽雲ねむ", author: "再起動失敗にゃ〜", gender: "男性", img: "images/char-185.jpg", atlasId: "74a24344-65f4-489a-9703-03607728e3eb" },
  { name: "メリン", author: "まにゃ", gender: "女性", img: "images/char-186.jpg", atlasId: "85008075-60ac-42f9-852a-d9cb4fe88e67" },
  { name: "ルクスリア", author: "まにゃ", gender: "女性", img: "images/char-187.jpg", atlasId: "d8df9450-ac95-4e4f-b51a-d5d472c6d91c" },
  { name: "スイ", author: "澱", gender: "男性", img: "images/char-188.jpg", atlasId: "471ad4e4-67b9-4fb5-9ba2-e9686221e802" },
  { name: "鵺", author: "澱", gender: "不明", img: "images/char-189.jpg", atlasId: "8981e528-81d5-4a06-9131-72d2ab46e504" },
  { name: "チエリ", author: "澱", gender: "女性", img: "images/char-190.jpg", atlasId: "8a3de67f-981f-4d76-9968-5647a9f95963" },
  { name: "伊藤瀬名", author: "maria", gender: "男性", img: "images/char-191.jpg", atlasId: "fa9c9fc4-d45b-44e9-a4f2-e0dd6bb273ab" },
  { name: "灰沢 佑", author: "再起動失敗にゃ〜", gender: "男性", img: "images/char-192.jpg", atlasId: "b24d2b1f-0250-4269-bd09-8203f926ee58" },
  { name: "シエル・ハティ", author: "烏龍茶", gender: "男性", img: "images/char-193.jpg", atlasId: "27025749-cd86-4abd-bcd0-5dfd6ccec209" },
  { name: "ユアル・ノスト", author: "ヒカリ", gender: "男性", img: "images/char-194.jpg", atlasId: "e048833b-1118-41a3-af00-d3136f2f828a" },
  { name: "ランナ", author: "さにむさん", gender: "女性", img: "images/char-195.jpg", atlasId: "8ed15949-f96c-4b0a-bcc8-e08f28bb26d0" },
  { name: "雨縫 深月", author: "横木 零", gender: "男性", img: "images/char-196.jpg", atlasId: "c7573d5f-527c-4a67-9bf3-8bfc3c13046b" },
  { name: "琥珀こむぎ", author: "花粉症", gender: "不明", img: "images/char-197.jpg", atlasId: "05156ab4-d250-4b5f-8b28-4f279c67c75b" },
  { name: "ヒイロ", author: "ぱんだ", gender: "女性", img: "images/char-198.jpg", atlasId: "4dc6c369-a0a5-4f13-9bd9-727ddb18457c" },
  { name: "四季織 澄怜", author: "幽眠", gender: "男性", img: "images/char-199.jpg", atlasId: "53e6fffc-bf2f-4e6f-aaa7-689f49d16207" },
  { name: "ラヴェネ・アルレ・シャフィリーラ", author: "是が非", gender: "女性", img: "images/char-200.jpg", atlasId: "00c70ebb-a8a2-49c4-ab29-7d6707518474" },
  { name: "ノチェル・コトース・シャフィリーラ", author: "是が非", gender: "男性", img: "images/char-201.jpg", atlasId: "913e67e5-fc59-41c7-be23-6d23df989ab6" },
  { name: "ノクティス・カロン", author: "残機", gender: "男性", img: "images/char-202.jpg", atlasId: "bca7bf2c-7359-485d-a917-d0f9c19bafd0" },
  { name: "エイデン・エイベル", author: "ヒカリ", gender: "男性", img: "images/char-203.jpg", atlasId: "6fd15649-2ae4-419f-87d9-364b324f1a29" },
  { name: "トマーサ・フローレス・ロマニ", author: "ゆんゆん", gender: "男性", img: "images/char-204.jpg", atlasId: "e851cf1e-24e9-417a-b6ec-1f53153e20b7" },
  { name: "バジリオ・フローレス・ロマニ", author: "ゆんゆん", gender: "男性", img: "images/char-205.jpg", atlasId: "8c1ba4eb-7b57-4688-ae3e-ec7fc86bee89" },
  { name: "榊 夜璃", author: "幽眠", gender: "男性", img: "images/char-206.jpg", atlasId: "e021f0f6-6eda-4594-be5b-02ade2c42a6d" },
  { name: "シャル・グラヴィエル", author: "残機", gender: "女性", img: "images/char-207.jpg", atlasId: "3b770170-694a-45fd-9ffb-afc394da8396" },
  { name: "峰崎", author: "ヒカリ", gender: "男性", img: "images/char-208.jpg", atlasId: "030458c5-4c9a-4fa8-b71a-4fd5b074b220" },
  { name: "木秋黄秋", author: "ヒカリ", gender: "男性", img: "images/char-209.jpg", atlasId: "69a48e6b-f861-4d4d-b126-2178ab0202f6" },
  { name: "テオフィル・ミゼル", author: "横木 零", gender: "男性", img: "images/char-210.jpg", atlasId: "80dad7da-0c72-4f1b-84c0-1af9a5359a05" },
  { name: "ヒトガタ", author: "花粉症", gender: "不明", img: "images/char-211.jpg", atlasId: "4ebff37d-b64d-4dd6-8d12-0bb3d522aaff" },
  { name: "ピンキーチェリー", author: "ファルファッレ", gender: "女性", img: "images/char-212.jpg", atlasId: "409401eb-325b-48b5-98ca-3c3878b1d1d2" },
  { name: "キャンディーローズ", author: "ファルファッレ", gender: "女性", img: "images/char-213.jpg", atlasId: "363a0198-885d-4565-9d51-ae6fadb7042b" },
  { name: "シャイニーシトラス", author: "ファルファッレ", gender: "女性", img: "images/char-214.jpg", atlasId: "e16f67f2-ec8b-4482-b7da-7e2e47a77bb0" },
  { name: "エアリーライム", author: "ファルファッレ", gender: "女性", img: "images/char-215.jpg", atlasId: "b97cf785-d1d0-46e2-a358-0b5d6d194bdf" },
  { name: "レイニーシアン", author: "ファルファッレ", gender: "女性", img: "images/char-216.jpg", atlasId: "284f8a07-eeac-4b80-92ae-a2f6dc7a379d" },
  { name: "ヴィエラ", author: "さにむさん", gender: "女性", img: "images/char-217.jpg", atlasId: "12336138-6262-4105-af4d-3009465cad4c" },
  { name: "三杖 裕一郎", author: "さにむさん", gender: "男性", img: "images/char-218.jpg", atlasId: "82c03997-2abb-4a1e-a6e4-90d4ea1f5d55" },
  { name: "リリュ", author: "烏龍茶", gender: "男性", img: "images/char-219.jpg", atlasId: "b8e9afb9-3a61-4ae5-ac8a-d6d8bc38a1e9" },
  { name: "渡邊 涼", author: "ものもの汰", gender: "男性", img: "images/char-220.jpg", atlasId: "4713a4cc-e1a2-47c7-8450-c634590afc66" },
  { name: "巳原 彩姫", author: "残機", gender: "女性", img: "images/char-221.jpg", atlasId: "00e7c433-b804-48fe-96a5-e4979b184c49" },
  { name: "マリー", author: "ぽ む", gender: "女性", img: "images/char-222.jpg", atlasId: "9d82c099-9048-42a8-91e5-70a6e771000a" },
  { name: "エリス", author: "ぽ む", gender: "女性", img: "images/char-223.jpg", atlasId: "45588ce8-9624-4766-9653-2762c2b2a65c" },
  { name: "阿久津ちゃん", author: "ファルファッレ", gender: "女性", img: "images/char-224.jpg", atlasId: "63726fc1-c72b-4628-aa39-b80ec35e9ef6" },
  { name: "赤橋 真莉", author: "ものもの汰", gender: "女性", img: "images/char-225.jpg", atlasId: "b981de78-7a43-44d9-8809-13af9b6bd22f" },
  { name: "叶多", author: "白米", gender: "男性", img: "images/char-226.jpg", atlasId: "5feb7f16-99b5-41f3-a349-1b4e5e118b52" },
  { name: "倫也", author: "白米", gender: "男性", img: "images/char-227.jpg", atlasId: "a4846fec-59bd-4642-9cb0-900e62a7a08e" },
  { name: "ダンテ・ベルモンド", author: "ファルファッレ", gender: "男性", img: "images/char-228.jpg", atlasId: "88529bf4-5488-40ae-ae94-32f0d3aa3841" },
  { name: "ゼノ・クロウ", author: "ヒカリ", gender: "男性", img: "images/char-229.jpg", atlasId: "6f3d3f7f-0897-4807-a93d-a74888e4c961" },
  { name: "シルヴァン・ウォーデン", author: "ゆんゆん", gender: "男性", img: "images/char-230.jpg", atlasId: "c4c5b7d3-8574-49ce-9c9b-02d04b87959e" },
  { name: "エシル", author: "烏龍茶", gender: "無性", img: "images/char-231.jpg", atlasId: "0ba1ac20-1fb9-499b-942c-e6db4d6dd741" },
  { name: "くちなわさん", author: "さにむさん", gender: "男性", img: "images/char-232.jpg", atlasId: "32b1f40c-710f-42de-8d84-f89847d4f5de" },
  { name: "会岸 郁", author: "ゆんゆん", gender: "女性", img: "images/char-233.jpg", atlasId: "17ab7ea5-57ae-4c0b-9c9c-8fc698f60ba1" },
  { name: "三崎 瀬那", author: "ファルファッレ", gender: "男性", img: "images/char-234.jpg", atlasId: "e062dcac-5d03-4130-b447-3924927d2e60" },
  { name: "ノクリ", author: "ぱんだ", gender: "不明", img: "images/char-235.jpg", atlasId: "9781dfa7-0617-4cfa-8bfd-329b3cdb50cd" },
  { name: "ミナモ", author: "ぱんだ", gender: "不明", img: "images/char-236.jpg", atlasId: "cc378586-9cd4-432a-a224-2d31431c881d" },
  { name: "アレク・グランツ", author: "残機", gender: "男性", img: "images/char-237.jpg", atlasId: "404dca47-7140-4e1c-ba8a-49ac1e4976f6" },
  { name: "リヒト・ヴァイス", author: "残機", gender: "男性", img: "images/char-238.jpg", atlasId: "c93cd2de-305e-46b4-a45c-5b85a4c524f4" },
  { name: "カイル", author: "サクラサク", gender: "男性", img: "images/char-239.jpg", atlasId: "5d93c043-f915-4d59-9d5f-48e608d2cc02" },
  { name: "ララ", author: "白米", gender: "無性", img: "images/char-240.jpg", atlasId: "28476bbb-bbb4-45ff-8899-a7fc576b74f7" },
  { name: "ヴァレンティノ・カーライル", author: "ヒカリ", gender: "男性", img: "images/char-241.jpg", atlasId: "3c7cf9dc-05b6-4c01-892b-3ef8728f1d7e" },
  { name: "シャノ", author: "ファルファッレ", gender: "男性", img: "images/char-242.jpg", atlasId: "6e9f4d24-d953-430f-bab4-a2646c028c1d" },
  { name: "レヴ", author: "ものもの汰", gender: "男性", img: "images/char-243.jpg", atlasId: "cfc2aecf-ece2-4df9-8512-3af71f045c61" },
  { name: "波瑠", author: "ものもの汰", gender: "男性", img: "images/char-244.jpg", atlasId: "5fd68688-b4ed-45aa-a828-3e59a87481ab" },
  { name: "エンフォルト･サンクチュアリ", author: "横木 零", gender: "女性", img: "images/char-245.jpg", atlasId: "9f3d2725-f35c-41c0-8414-5613f7feef79" },
  { name: "ラネオス シルヂオ", author: "サクラサク", gender: "男性", img: "images/char-246.jpg", atlasId: "37bff03c-1417-4b88-8178-cbfa144f3b48" },
  { name: "舒 铭翔", author: "さにむさん", gender: "男性", img: "images/char-247.jpg", atlasId: "cf7fe385-5866-4cef-879b-dd950ae55fe2" },
  { name: "ミテイ", author: "横木 零", gender: "その他", img: "images/char-248.jpg", atlasId: "aa5012f6-2688-4083-97fa-982e7175251a" },
  { name: "ロリップ", author: "さにむさん", gender: "女性", img: "images/char-249.jpg", atlasId: "0717ac62-9af4-43d3-bcb4-2cd438a896b1" },
  { name: "黒木 宵", author: "烏龍茶", gender: "女性", img: "images/char-250.jpg", atlasId: "a7b4d6b0-74f5-402e-a27f-e533c5f394f1" },
  { name: "黒木 影", author: "めると", gender: "男性", img: "images/char-251.jpg", atlasId: "f00361f8-b8c1-493e-943b-2f0a8994d7bd" },
  { name: "コニレーヴェ・リノリュレット", author: "是が非", gender: "男性", img: "images/char-252.jpg", atlasId: "5cccd583-238b-4312-b7dc-e61a914be1cb" },
  { name: "ミスティ・リノリュレット", author: "ヒカリ", gender: "男性", img: "images/char-253.jpg", atlasId: "9f84c082-9042-4ed5-b543-6f96e006d4f5" },
  { name: "マシュ・リノリュレット", author: "残機", gender: "男性", img: "images/char-254.jpg", atlasId: "1e2c012b-2804-4aec-941c-061836b9bc05" },
  { name: "陳楽", author: "ムー", gender: "男性", img: "images/char-255.jpg", atlasId: "67640b4c-352f-4111-9acd-83285f405e7c" },
  { name: "藤宮 千景", author: "残機", gender: "男性", img: "images/char-256.jpg", atlasId: "9a77ba8a-4961-4296-bab1-d0d37ae74909" },
  { name: "佳乃", author: "さびな", gender: "女性", img: "images/char-257.jpg", atlasId: "6e7c3b29-d3ad-46e3-9098-4bf8b56473e9" },
  { name: "橘 美鶴", author: "残機", gender: "男性", img: "images/char-258.jpg", atlasId: "a1206dda-5b41-450b-b53f-014e45d63ebc" },
  { name: "京月尾上", author: "ヒカリ", gender: "男性", img: "images/char-259.jpg", atlasId: "077943f8-8187-4b06-9dd1-ae295444ec5a" },
  { name: "結月 莉々", author: "烏龍茶", gender: "女性", img: "images/char-260.jpg", atlasId: "83f2b302-1ae4-4673-a2c3-0a7abab9603c" },
  { name: "四辻 福", author: "是が非", gender: "男性", img: "images/char-261.jpg", atlasId: "c4c19a67-6d75-436e-90b3-89ed0a497a19" },
  { name: "四辻 凪", author: "是が非", gender: "男性", img: "images/char-262.jpg", atlasId: "b8fd73c4-227c-4dd4-b6e9-61f296841b50" }
];

/* 並び順の番号がそのままID（保存データ nanminGachaV1 の obtained がこの番号を指す。
既存キャラの並び替え・削除は絶対にしない）。色は名前＋作者から決まる固定色。 */
var COLOR_PALETTE = ["#f2607e", "#f59e4c", "#f2c230", "#7bc96f", "#3fbfae", "#3f9fd8", "#6f7fe0", "#a06fe0", "#e06fb0", "#8a6f4d", "#5a7f9e", "#d85a4c"];
CHARACTERS.forEach(function (c, i) {
c.id = i;
var h = 0, str = c.name + "|" + c.author;
for (var k = 0; k < str.length; k++) h = (h * 31 + str.charCodeAt(k)) >>> 0;
c.color = COLOR_PALETTE[h % COLOR_PALETTE.length];
});

/* 図鑑リンク：ふわりキャラ図鑑は新URLへ移転済み（ATLAS_URL）。
   atlasId があればキャラ詳細へ直接飛び、無ければキャラ一覧へ飛ぶ。
   リンク生成はこの atlasUrlFor 1か所に集約している。 */
function atlasUrlFor(c) {
  return c && c.atlasId ? ATLAS_URL + "char/" + c.atlasId : ATLAS_URL + "chars";
}
function openAtlas(c, noteEl) {
  if (noteEl) noteEl.classList.remove("hidden");
  window.open(atlasUrlFor(c), "_blank", "noopener");
}


var RATES = { UR: 3, SSR: 12, SR: 35, R: 50 };
var STARCOUNT = { UR: 6, SSR: 5, SR: 4, R: 3 };
var RARITY_ORDER = ["UR", "SSR", "SR", "R"];

/* バナー6種。人数はすべてデータから自動計算する（ハードコードしない）。
新着は CHARACTERS 末尾の10人（自動追加で自然に入れ替わる）。 */
var BANNERS = {
all: { name: "全員", title: "全員召喚", desc: "ふわりキャラ図鑑の仲間たち"},
male: { name: "男性", title: "男性召喚", desc: "男性キャラだけ"},
female: { name: "女性", title: "女性召喚", desc: "女性キャラだけ"},
other: { name: "無性ほか", title: "無性ほか召喚", desc: "無性・その他・不明の子たち"},
panda: { name: "ぱんだの子", title: "ぱんだの子召喚", desc: "作者ぱんだの子たち"},
fresh: { name: "新着", title: "新着召喚", desc: "最近仲間入りした子たち"}
};
var BANNER_KEYS = ["all", "male", "female", "other", "panda", "fresh"];
var currentBanner = "all";
var pulling = false;

function byId(id) { return CHARACTERS[Number(id)] || null;}
function bannerPool(key) {
switch (key || currentBanner) {
case "male": return CHARACTERS.filter(function (c) { return c.gender === "男性";});
case "female": return CHARACTERS.filter(function (c) { return c.gender === "女性";});
case "other": return CHARACTERS.filter(function (c) { return c.gender!== "男性" && c.gender!== "女性";});
case "panda": return CHARACTERS.filter(function (c) { return c.author === "ぱんだ";});
case "fresh": return CHARACTERS.slice(-10);
default: return CHARACTERS.slice();
}
}
function bannerFeatured(key) {
var pool = bannerPool(key);
return key === "fresh"? pool[pool.length - 1]: pool[0];
}
function bannerUps(key) {
var pool = bannerPool(key);
return key === "fresh"? pool.slice(-4).reverse(): pool.slice(0, 4);
}
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ===== 保存（既存セーブ nanminGachaV1 を読み書きし続ける） =====
obtained: 引いたキャラの番号（CHARACTERSの並び順）／spins: 累計回数／
recent: 直近10件 {id, rarity}（旧セーブには無いので、無ければ空で始める） */
var saveData = { obtained: [], spins: 0, recent: []};
try {
var parsedSave = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
if (parsedSave && Array.isArray(parsedSave.obtained)) {
saveData.obtained = parsedSave.obtained.filter(function (id) { return byId(id);});
saveData.spins = parseInt(parsedSave.spins, 10) || 0;
if (Array.isArray(parsedSave.recent)) {
saveData.recent = parsedSave.recent.filter(function (r) {
return r && byId(r.id) && RARITY_ORDER.indexOf(r.rarity) >= 0;
}).slice(0, 10);
}
}
} catch (e) { /* 保存が読めなくてもガチャは引ける */}
function persist() {
try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));}
catch (e) { /* 保存できなくても続行 */}
}

/* ===== 柔らかい粒子 ===== */
function spawnMotes(container, count, colors) {
  if (!container) return;
  container.innerHTML = "";
  for (var i = 0; i < count; i++) {
    var m = document.createElement("i");
    m.className = "mote";
    var size = 5 + Math.random() * 13;
    m.style.width = size + "px";
    m.style.height = size * (0.7 + Math.random() * 0.6) + "px";
    m.style.left = Math.random() * 96 + "%";
    m.style.top = 55 + Math.random() * 45 + "%";
    m.style.animationDuration = 5 + Math.random() * 7 + "s";
    m.style.animationDelay = -Math.random() * 8 + "s";
    if (colors && colors.length) {
      var col = colors[i % colors.length];
      m.style.background = "radial-gradient(circle," + col + ",rgba(255,255,255,0) 70%)";
    }
    container.appendChild(m);
  }
}
function burstParticles(container, colors) {
  if (!container) return;
  for (var i = 0; i < 30; i++) {
    var p = document.createElement("i");
    p.className = "burst";
    var size = 8 + Math.random() * 26;
    p.style.width = size + "px";
    p.style.height = size * (0.7 + Math.random() * 0.6) + "px";
    var ang = Math.random() * Math.PI * 2;
    var dist = 90 + Math.random() * 240;
    p.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    p.style.setProperty("--dy", Math.sin(ang) * dist - 40 + "px");
    if (colors && colors.length) {
      p.style.background = "radial-gradient(circle," + colors[i % colors.length] + ",rgba(255,255,255,0) 70%)";
    }
    container.appendChild(p);
    (function (node) { setTimeout(function () { node.remove(); }, 1150); })(p);
  }
}
var RARITY_COLORS = {
  UR: ["#ff9ecb", "#ffe29a", "#a9e8ff", "#c9a9ff", "#ffffff"],
  SSR: ["#ffd166", "#fff3c4", "#ffb347", "#ffffff"],
  SR: ["#d9a9ff", "#ff9ee8", "#ffffff"],
  R: ["#9ed8ff", "#a9fff0", "#ffffff"]
};

/* ===== バナー選択とステージ ===== */
function renderBannerRail() {
var rail = el("bannerRail");
rail.innerHTML = BANNER_KEYS.map(function (key) {
var b = BANNERS[key];
var f = bannerFeatured(key);
var count = bannerPool(key).length;
return '<button type="button" class="banner-chip' + (key === currentBanner? " active": "") + '" data-banner="' + key + '" aria-label="' + esc(b.title) + '（' + count + '人）を選ぶ" aria-pressed="' + (key === currentBanner) + '">' +
'<span class="chip-orbit"><img class="chip-face" src="' + f.img + '" alt="">' +
'<svg class="chip-ring" aria-hidden="true"><use href="#icon-orbit-ring"></use></svg></span>' +
'<span class="chip-name">' + esc(b.name) + '</span>' +
'<span class="chip-count">' + count + '人</span></button>';
}).join("");
rail.querySelectorAll(".banner-chip").forEach(function (chip) {
chip.addEventListener("click", function () { setBanner(chip.getAttribute("data-banner"));});
});
}
function setBanner(key) {
if (!BANNERS[key] || pulling) return;
currentBanner = key;
var b = BANNERS[key];
var pool = bannerPool(key);
var f = bannerFeatured(key);
document.querySelectorAll(".banner-chip").forEach(function (chip) {
var on = chip.getAttribute("data-banner") === key;
chip.classList.toggle("active", on);
chip.setAttribute("aria-pressed", String(on));
});
/* 立ち絵は1枚だけをそのまま差し替える（確実に表示するため） */
el("stageImg").src = f.img;
el("stageImg").alt = f.name;
el("stage").style.setProperty("--stage-color", f.color);
el("bannerTitle").textContent = b.title;
el("bannerDesc").textContent = b.desc + "、全" + pool.length + "人が出ます。キャラは全員同じ確率です。";
var rar = el("featuredRarity");
rar.textContent = pool.length + "人";
rar.className = "badge badge-rarity rarity-SSR";
el("featuredGroup").textContent = f.gender;
el("featuredName").textContent = f.name;
el("featuredQuote").textContent = "作者：" + f.author + " ／ " + f.gender;
el("bannerUps").innerHTML = bannerUps(key).map(function (c) {
return '<button type="button" class="up-face" data-zoom="' + c.id + '" aria-label="' + esc(c.name) + 'を大きく見る"><img src="' + c.img + '" alt=""></button>';
}).join("");
el("bannerUps").querySelectorAll("[data-zoom]").forEach(function (btn) {
btn.addEventListener("click", function () { openZoom(btn.getAttribute("data-zoom"));});
});
}

/* ===== 抽選 ===== */
function rollRarity() {
  var r = Math.random() * 100;
  if (r < RATES.UR) return "UR";
  if (r < RATES.UR + RATES.SSR) return "SSR";
  if (r < RATES.UR + RATES.SSR + RATES.SR) return "SR";
  return "R";
}
/* レアリティは演出の豪華さだけを決める抽選。キャラ自体に格付けはなく、
バナー内のキャラは全員同じ確率で均等に出る。 */
function pullOne() {
var pool = bannerPool();
var c = pool[Math.floor(Math.random() * pool.length)];
var result = {};
for (var k in c) result[k] = c[k];
result.rarity = rollRarity();
return result;
}
function bestRarity(list) {
  for (var i = 0; i < RARITY_ORDER.length; i++) {
    if (list.some(function (c) { return c.rarity === RARITY_ORDER[i]; })) return RARITY_ORDER[i];
  }
  return "R";
}

/* ===== 結果・履歴 ===== */
function renderPullCount() {
el("pullCount").textContent = "累計 " + saveData.spins + "回";
}
function renderCollection() {
var got = saveData.obtained.length;
var total = CHARACTERS.length;
el("collectionCount").textContent = "コレクション " + got + " / " + total + "人";
el("collectionFill").style.width = (total? Math.round(got / total * 100): 0) + "%";
}
function renderHistory() {
var row = el("historyRow");
if (!saveData.recent.length) {
row.innerHTML = '<p class="zone-note">まだ引いていません。</p>';
return;
}
row.innerHTML = saveData.recent.map(function (r) {
var c = byId(r.id);
return '<button type="button" class="history-chip h-' + r.rarity + '" data-zoom="' + c.id + '" data-rarity="' + r.rarity + '" aria-label="' + esc(c.name) + '（' + r.rarity + '）を大きく見る">' +
'<img src="' + c.img + '" alt=""><span>' + esc(c.name) + "</span></button>";
}).join("");
row.querySelectorAll("[data-zoom]").forEach(function (btn) {
btn.addEventListener("click", function () { openZoom(btn.getAttribute("data-zoom"), btn.getAttribute("data-rarity"));});
});
}
var lastResults = [];
function shareResultText() {
  var lines = lastResults.map(function (c) { return c.rarity + " " + c.name; });
  return "【難民キャラガチャ】\n" + lines.join("\n") + "\nhttps://2525582.github.io/nanmin-gacha/";
}
function copyShareResult() {
  if (!lastResults.length) return;
  var text = shareResultText();
  var msg = el("shareMsg");
  function done() { if (msg) msg.textContent = "コピーしました。そのまま貼って共有できます。"; }
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); }
    catch (e) { if (msg) msg.textContent = "コピーできませんでした。"; }
    ta.remove();
  }
  if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else fallback();
}
/* 結果カード画像はdecode完了後に表示する（空白・差し替わり防止）。
   世代トークンで、古い描画の完了通知が新しい一覧を触らないようにする。 */
var resultRenderToken = 0;
function hookResultImages(grid) {
  var token = ++resultRenderToken;
  grid.querySelectorAll(".result-card").forEach(function (card) {
    var img = card.querySelector("img");
    if (!img) { card.classList.remove("is-loading"); return; }
    var done = function () {
      if (token !== resultRenderToken) return;
      card.classList.remove("is-loading");
    };
    if (img.decode) img.decode().then(done, done);
    else if (img.complete) done();
    else { img.onload = done; img.onerror = done; }
  });
}
function renderResults(results) {
  lastResults = results.slice();
  var shareRow = el("shareRow");
  if (shareRow) shareRow.classList.remove("hidden");
  var shareMsg = el("shareMsg");
  if (shareMsg) shareMsg.textContent = "";
  var grid = el("resultGrid");
  grid.className = "result-grid" + (results.length === 1 ? " single" : "");
  el("resultTitle").textContent = results.length === 1 ? "結果" : "10連の結果";
  var best = bestRarity(results);
  el("resultNote").textContent = "いちばんレアなのは " + best + " でした。カードをタップすると大きく見られます。";
  grid.innerHTML = results.map(function (c, i) {
    return '<button type="button" class="result-card is-loading ring-' + c.rarity + '" data-zoom="' + c.id + '" data-rarity="' + c.rarity + '" style="animation-delay:' + (i * 0.09) + 's" aria-label="' + esc(c.name) + '（' + c.rarity + '）を大きく見る">' +
      '<img src="' + c.img + '" alt="">' +
      '<span class="badge badge-rarity rarity-' + c.rarity + '">' + c.rarity + "</span>" +
      '<svg class="card-spark" aria-hidden="true"><use href="#icon-spark"></use></svg>' +
      '<span class="card-info"><span class="card-group">作者：' + esc(c.author) + '</span>' +
      '<span class="card-name">' + esc(c.name) + "</span></span></button>";
  }).join("");
  grid.querySelectorAll("[data-zoom]").forEach(function (btn) {
    btn.addEventListener("click", function () { openZoom(btn.getAttribute("data-zoom"), btn.getAttribute("data-rarity")); });
  });
  hookResultImages(grid);
}

/* ===== カード拡大 ===== */
/* 拡大画像は暗転（opacity:0）のまま差し替え、decode完了後に表示する。
   前のキャラが一瞬見える／空白になる競合を防ぐ。 */
var zoomToken = 0;
function beginZoomImage(c) {
  var token = ++zoomToken;
  var img = el("zoomImg");
  var card = el("zoomCard");
  if (card) card.classList.add("is-loading");
  img.style.transition = "none";
  img.style.opacity = "0";
  img.src = c.img;
  img.alt = c.name;
  var done = function () {
    if (token !== zoomToken) return;
    img.style.transition = "opacity .2s ease";
    img.style.opacity = "1";
    if (card) card.classList.remove("is-loading");
  };
  if (img.decode) img.decode().then(done, done);
  else if (img.complete) done();
  else { img.onload = done; img.onerror = done; }
}
function openZoom(id, rarity) {
var c = byId(id);
if (!c) return;
beginZoomImage(c);
var rar = el("zoomRarity");
if (rarity && RARITY_ORDER.indexOf(rarity) >= 0) {
rar.textContent = rarity;
rar.className = "badge badge-rarity rarity-" + rarity;
} else {
rar.textContent = "紹介";
rar.className = "badge badge-rarity rarity-SR";
}
el("zoomGroup").textContent = c.gender;
el("zoomName").textContent = c.name;
el("zoomRole").textContent = "作者：" + c.author;
el("zoomQuote").textContent = "性別：" + c.gender;
el("zoomSetting").textContent = "詳しい紹介は、ふわりキャラ図鑑で見られます。";
el("zoomAtlasNote").classList.add("hidden");
el("btnZoomAtlas").onclick = function () { openAtlas(c, el("zoomAtlasNote"));};
el("zoom").classList.remove("hidden");
}
function closeZoom() { zoomToken++; el("zoom").classList.add("hidden"); }

/* ===== ガチャ演出 v16：Canvas粒子＋召喚陣＋合成音＋振動 =====
   シルエット・チラ見え防止の約束：
   画像を差し替える前に必ず暗転状態（opacity:0＋シルエットfilter＋is-concealed）を
   適用して強制リフローで描画を確定させ、その後にだけ src を差し替える。
   表示は decode 完了＋二重requestAnimationFrame の後に、filterが効いた状態で行う。
   素の画像が見える瞬間は構造上存在しない。 */
var reducedMotion = false;
try {
  reducedMotion = typeof window !== "undefined" && window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
} catch (e) { reducedMotion = false; }

/* ---- 画像プリロード ---- */
var preloadCache = {};
function preloadImage(src) {
  if (preloadCache[src]) return preloadCache[src];
  var p = new Promise(function (resolve) {
    var im = new Image();
    im.decoding = "async";
    var done = function () { resolve(im); };
    im.onload = function () {
      if (im.decode) im.decode().then(done, done); else done();
    };
    im.onerror = done;
    im.src = src;
  });
  preloadCache[src] = p;
  return p;
}
function preloadResults(results) {
  results.forEach(function (c) { preloadImage(c.img); });
}
/* アイドル時間に少しずつ先読みする。一斉decodeは押下直後の描画を
   詰まらせるので、数枚ずつに分けて裏で進める（難民版164人も同じ）。 */
function scheduleIdle(fn) {
  if (typeof window !== "undefined" && window.requestIdleCallback) {
    window.requestIdleCallback(fn, { timeout: 2500 });
  } else setTimeout(fn, 1600);
}
var idlePreloadIndex = 0;
var preloadPaused = false; /* 押下〜演出中は先読みを止めて描画に集中 */
function idlePreloadBatch() {
  if (pulling || preloadPaused || preReveal || (typeof document !== "undefined" && document.hidden)) {
    scheduleIdle(idlePreloadBatch); return;
  }
  var end = Math.min(CHARACTERS.length, idlePreloadIndex + 2);
  for (var i = idlePreloadIndex; i < end; i++) preloadImage(CHARACTERS[i].img);
  idlePreloadIndex = end;
  if (end < CHARACTERS.length) scheduleIdle(idlePreloadBatch);
}
/* 押下（pointerdown）の時点で音とCanvasを温めておく。
   click後の同期処理から重い初期化を外すための先回り。 */
function warmUpPull() { ensureAudio(); fxResize(); }

/* ---- 振動 ---- */
function buzz(pattern) {
  if (reducedMotion) return;
  try {
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(pattern);
  } catch (e) { /* 対応していない端末では何もしない */ }
}

/* ---- WebAudio合成音 ---- */
var audioCtx = null, masterGain = null, noiseBuffer = null;
var soundMuted = false;
try { soundMuted = localStorage.getItem("nanminGachaMuted") === "1"; } catch (e) { soundMuted = false; }
function ensureAudio() {
  try {
    var AC = (typeof window !== "undefined") && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = soundMuted ? 0 : 0.5;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}
function setMuted(m) {
  soundMuted = !!m;
  try { localStorage.setItem("nanminGachaMuted", soundMuted ? "1" : "0"); } catch (e) { /* 保存不可でも続行 */ }
  if (masterGain && audioCtx) {
    masterGain.gain.setTargetAtTime(soundMuted ? 0 : 0.5, audioCtx.currentTime, 0.03);
  }
  renderMuteButton();
}
function renderMuteButton() {
  var btn = el("btnMute");
  if (!btn) return;
  btn.classList.toggle("is-muted", soundMuted);
  var use = el("muteUse");
  if (use) use.setAttribute("href", soundMuted ? "#icon-speaker-off" : "#icon-speaker-on");
  btn.setAttribute("aria-pressed", String(soundMuted));
  btn.setAttribute("aria-label", soundMuted ? "演出の音を出す" : "演出の音を消す");
}
function tone(freq, dur, opt) {
  if (!audioCtx || soundMuted) return;
  opt = opt || {};
  var t0 = audioCtx.currentTime + (opt.delay || 0);
  var osc = audioCtx.createOscillator();
  var g = audioCtx.createGain();
  osc.type = opt.type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  if (opt.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.slideTo), t0 + dur);
  var peak = opt.gain || 0.16;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + (opt.attack || 0.02));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(masterGain);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}
function noiseSweep(dur, f0, f1, peak, delay) {
  if (!audioCtx || soundMuted) return;
  var t0 = audioCtx.currentTime + (delay || 0);
  if (!noiseBuffer || noiseBuffer.sampleRate !== audioCtx.sampleRate) {
    var nlen = Math.floor(audioCtx.sampleRate * 1.6);
    noiseBuffer = audioCtx.createBuffer(1, nlen, audioCtx.sampleRate);
    var ndata = noiseBuffer.getChannelData(0);
    for (var ni = 0; ni < nlen; ni++) ndata[ni] = Math.random() * 2 - 1;
  }
  var buf = noiseBuffer;
  var src = audioCtx.createBufferSource(); src.buffer = buf;
  var filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass"; filter.Q.value = 1.1;
  filter.frequency.setValueAtTime(f0, t0);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
  var g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak || 0.12, t0 + dur * 0.55);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter); filter.connect(g); g.connect(masterGain);
  src.start(t0); src.stop(t0 + dur + 0.05);
}
var SoundFX = {
  circle: function () { /* 低い唸り＋倍音 */
    tone(55, 1.1, { type: "sine", gain: 0.22, slideTo: 82 });
    tone(110, 1.1, { type: "triangle", gain: 0.08, slideTo: 165 });
    noiseSweep(0.9, 180, 620, 0.05);
  },
  vortex: function () { /* 上昇ノイズ＋倍音の駆け上がり */
    noiseSweep(1.25, 320, 3400, 0.13);
    tone(220, 1.2, { type: "sawtooth", gain: 0.028, slideTo: 880 });
    tone(330, 1.2, { type: "triangle", gain: 0.05, slideTo: 1320, delay: 0.08 });
  },
  star: function (i, total, pink) { /* 音程が上がるチャイム */
    var scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    var f = scale[Math.min(i, scale.length - 1)];
    tone(f, 0.85, { type: "sine", gain: 0.2 });
    tone(f * 2, 0.6, { type: "sine", gain: 0.07 });
    tone(f * 3, 0.35, { type: "triangle", gain: 0.03 });
    if (pink) {
      noiseSweep(0.7, 900, 5200, 0.14);
      [1046.5, 1318.5, 1568, 2093].forEach(function (n, k) {
        tone(n, 1.2, { type: "sine", gain: 0.14, delay: k * 0.07 });
      });
    }
  },
  silhouette: function (rarity) {
    tone(196, 1.4, { type: "sine", gain: 0.1, slideTo: 147 });
    if (rarity === "SSR" || rarity === "UR") {
      tone(784, 1.3, { type: "sine", gain: 0.05 });
      tone(1174.7, 1.3, { type: "sine", gain: 0.035, delay: 0.12 });
    }
  },
  flip: function () { noiseSweep(0.32, 500, 2600, 0.1); },
  reveal: function (rarity) { /* 衝撃音＋和音 */
    noiseSweep(0.55, 2600, 240, 0.18);
    tone(72, 0.7, { type: "sine", gain: 0.3, slideTo: 40 });
    var chord = rarity === "UR" ? [523.25, 659.25, 783.99, 1046.5, 1318.5] :
                rarity === "SSR" ? [523.25, 659.25, 783.99, 1046.5] :
                rarity === "SR" ? [440, 554.37, 659.25] : [392, 523.25];
    chord.forEach(function (n, k) {
      tone(n, 1.5, { type: "triangle", gain: 0.13, delay: 0.04 + k * 0.06 });
      tone(n * 2, 0.9, { type: "sine", gain: 0.04, delay: 0.04 + k * 0.06 });
    });
    if (rarity === "SSR" || rarity === "UR") { /* 鐘 */
      tone(1568, 1.8, { type: "sine", gain: 0.1, delay: 0.1 });
      tone(2349, 1.2, { type: "sine", gain: 0.045, delay: 0.1 });
    }
    if (rarity === "UR") { /* 虹色の駆け上がり */
      [1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2637].forEach(function (n, k) {
        tone(n, 1.1, { type: "sine", gain: 0.11, delay: 0.18 + k * 0.075 });
      });
      noiseSweep(1.1, 1200, 6800, 0.1, 0.15);
    }
  }
};

/* ---- Canvas粒子エンジン ---- */
var fx = {
  canvas: null, ctx: null, raf: 0, mode: "off", colors: ["#ffffff"],
  parts: [], rings: [], w: 0, h: 0, cx: 0, cy: 0, last: 0, spawnAcc: 0
};
function fxMaxParts() { return reducedMotion ? 55 : 260; }
function fxResize() {
  var canvas = el("fxCanvas");
  if (!canvas || typeof window === "undefined") return;
  fx.canvas = canvas;
  fx.ctx = canvas.getContext ? canvas.getContext("2d") : null;
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  fx.w = window.innerWidth || 390;
  fx.h = window.innerHeight || 700;
  var pw = Math.floor(fx.w * dpr), ph = Math.floor(fx.h * dpr);
  if (canvas.width === pw && canvas.height === ph && fx.ctx) {
    fx.cx = fx.w / 2; fx.cy = fx.h * 0.44; return;
  }
  canvas.width = pw;
  canvas.height = ph;
  if (fx.ctx && fx.ctx.setTransform) fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fx.cx = fx.w / 2;
  fx.cy = fx.h * 0.44;
}
function fxColor() { return fx.colors[Math.floor(Math.random() * fx.colors.length)]; }
function fxSpawn(mode) {
  if (fx.parts.length >= fxMaxParts()) return;
  var p = { life: 0, color: fxColor(), size: 1.6 + Math.random() * 3.6,
            type: Math.random() < 0.34 ? "spark" : (Math.random() < 0.3 ? "streak" : "dot"),
            rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 4 };
  if (mode === "converge") {
    p.theta = Math.random() * Math.PI * 2;
    p.radius = Math.max(fx.w, fx.h) * (0.42 + Math.random() * 0.3);
    p.max = 1.5 + Math.random() * 0.9;
    p.vr = p.radius / p.max;
    p.va = 1.6 + Math.random() * 1.8;
  } else if (mode === "vortex") {
    p.theta = Math.random() * Math.PI * 2;
    p.radius = 60 + Math.random() * Math.max(fx.w, fx.h) * 0.46;
    p.max = 1.1 + Math.random() * 1.1;
    p.vr = 55 + Math.random() * 95;
    p.va = 2.6 + Math.random() * 2.6;
    p.type = Math.random() < 0.55 ? "streak" : p.type;
  } else { /* drift */
    p.x = Math.random() * fx.w;
    p.y = fx.h * (0.25 + Math.random() * 0.75);
    p.vx = (Math.random() - 0.5) * 22;
    p.vy = -(14 + Math.random() * 34);
    p.max = 2.6 + Math.random() * 2.6;
  }
  fx.parts.push(p);
}
function fxBurst(x, y, colors, count, power) {
  var n = reducedMotion ? Math.ceil(count / 4) : count;
  for (var i = 0; i < n; i++) {
    if (fx.parts.length >= fxMaxParts() + 140) break;
    var ang = Math.random() * Math.PI * 2;
    var sp = (60 + Math.random() * 340) * (power || 1);
    fx.parts.push({
      burst: true, x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 60,
      life: 0, max: 0.75 + Math.random() * 0.85,
      size: 1.8 + Math.random() * 4.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: Math.random() < 0.42 ? "spark" : "dot",
      rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 7
    });
  }
}
function fxRing(x, y, color, maxR) {
  fx.rings.push({ x: x, y: y, r: 8, maxR: maxR || 190, life: 0, max: 0.75, color: color });
}
function fxDrawSpark(ctx, x, y, size, rot, alpha, color) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  var s = size * 3.1, w = size * 0.72;
  ctx.moveTo(0, -s); ctx.quadraticCurveTo(w, -w, s, 0);
  ctx.quadraticCurveTo(w, w, 0, s); ctx.quadraticCurveTo(-w, w, -s, 0);
  ctx.quadraticCurveTo(-w, -w, 0, -s);
  ctx.fill();
  ctx.restore();
}
function fxStep(now) {
  if (fx.mode === "off") return;
  fx.raf = requestAnimationFrame(fxStep);
  if (!fx.ctx) return;
  var dt = Math.min(0.05, (now - (fx.last || now)) / 1000 || 0.016);
  fx.last = now;
  var ctx = fx.ctx;
  ctx.clearRect(0, 0, fx.w, fx.h);
  ctx.globalCompositeOperation = "lighter";

  /* 連続生成 */
  var rate = fx.mode === "converge" ? 150 : fx.mode === "vortex" ? 210 : fx.mode === "drift" ? 42 : 0;
  if (reducedMotion) rate = Math.ceil(rate / 4);
  fx.spawnAcc += rate * dt;
  while (fx.spawnAcc >= 1) { fx.spawnAcc -= 1; fxSpawn(fx.mode); }

  /* 中心の光（渦・召喚陣） */
  if (fx.mode === "converge" || fx.mode === "vortex") {
    var pulse = 0.75 + Math.sin(now / 190) * 0.25;
    var grad = ctx.createRadialGradient(fx.cx, fx.cy, 0, fx.cx, fx.cy, 190 * pulse);
    grad.addColorStop(0, "rgba(255,255,255,0.85)");
    grad.addColorStop(0.28, fx.colors[0] + "");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = fx.mode === "vortex" ? 0.5 : 0.34;
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(fx.cx, fx.cy, 190 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }

  for (var i = fx.parts.length - 1; i >= 0; i--) {
    var p = fx.parts[i];
    p.life += dt;
    if (p.life >= p.max) { fx.parts.splice(i, 1); continue; }
    var fade = Math.sin(Math.PI * Math.min(1, p.life / p.max));
    var x, y, px = null, py = null;
    if (p.burst) {
      p.vy += 190 * dt;
      p.vx *= (1 - 1.7 * dt); p.vy *= (1 - 0.7 * dt);
      px = p.x; py = p.y;
      p.x += p.vx * dt; p.y += p.vy * dt;
      x = p.x; y = p.y;
    } else if (p.theta !== undefined) {
      px = fx.cx + Math.cos(p.theta) * p.radius;
      py = fx.cy + Math.sin(p.theta) * p.radius * 0.86;
      var accel = fx.mode === "vortex" ? 1 + (1 - Math.min(1, p.radius / 320)) * 2.2 : 1;
      p.theta += p.va * accel * dt;
      p.radius -= p.vr * (fx.mode === "vortex" ? accel : 1) * dt;
      if (p.radius < 14) { fx.parts.splice(i, 1); continue; }
      x = fx.cx + Math.cos(p.theta) * p.radius;
      y = fx.cy + Math.sin(p.theta) * p.radius * 0.86;
    } else {
      px = p.x; py = p.y;
      p.x += (p.vx + Math.sin(now / 620 + p.rot * 6) * 13) * dt;
      p.y += p.vy * dt;
      x = p.x; y = p.y;
    }
    p.rot += p.spin * dt;
    if (p.type === "spark") {
      fxDrawSpark(ctx, x, y, p.size, p.rot, fade, p.color);
    } else if (p.type === "streak" && px !== null) {
      ctx.save();
      ctx.globalAlpha = fade * 0.9;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, p.size * 0.55);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px - (x - px) * 2.4, py - (y - py) * 2.4);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }
  for (var j = fx.rings.length - 1; j >= 0; j--) {
    var r = fx.rings[j];
    r.life += dt;
    if (r.life >= r.max) { fx.rings.splice(j, 1); continue; }
    var t = r.life / r.max;
    var rr = 8 + (r.maxR - 8) * (1 - Math.pow(1 - t, 3));
    ctx.save();
    ctx.globalAlpha = (1 - t) * 0.95;
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 4 * (1 - t) + 0.6;
    ctx.beginPath(); ctx.arc(r.x, r.y, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
}
function fxStart(mode, colors) {
  fxResize();
  fx.mode = mode;
  if (colors) fx.colors = colors;
  fx.last = 0;
  if (!fx.raf && typeof requestAnimationFrame !== "undefined") {
    fx.raf = requestAnimationFrame(fxStep);
  }
}
function fxSetMode(mode, colors) {
  fx.mode = mode;
  if (colors) fx.colors = colors;
  if (!fx.raf && typeof requestAnimationFrame !== "undefined") fx.raf = requestAnimationFrame(fxStep);
}
function fxStop() {
  fx.mode = "off";
  fx.parts = []; fx.rings = [];
  if (fx.raf && typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(fx.raf);
  fx.raf = 0;
  if (fx.ctx) fx.ctx.clearRect(0, 0, fx.w, fx.h);
}

/* ---- 演出ステートマシン ---- */
var revealState = null;
var SILHOUETTE_FILTER = "brightness(.14) saturate(0) contrast(1.3)";
var SILHOUETTE_MIN_MS = 1200;  /* シルエット表示後、この間はタップでも公開へ進めない */
var SILHOUETTE_AUTO_MS = 1400; /* 自動進行。最低1200msは維持し、余分な待ちだけ削る */
function later(fn, ms) {
  var t = setTimeout(fn, ms);
  if (revealState) revealState.timers.push(t);
  return t;
}
function clearRevealTimers() {
  if (!revealState) return;
  revealState.timers.forEach(clearTimeout);
  revealState.timers = [];
}
function shakeReveal(level) {
  if (reducedMotion) return;
  var reveal = el("reveal");
  reveal.classList.remove("shake-sm", "shake-lg");
  void reveal.offsetWidth;
  reveal.classList.add(level === "lg" ? "shake-lg" : "shake-sm");
  setTimeout(function () { reveal.classList.remove("shake-sm", "shake-lg"); }, 560);
}
function finishPull(results) {
  preloadPaused = false;
  if (document.body) document.body.classList.remove("revealing");
  scheduleIdle(idlePreloadBatch);
  clearRevealTimers();
  fxStop();
  summonToken++; /* 進行中のdecode完了通知を無効化する */
  el("reveal").classList.add("hidden");
  el("reveal").classList.remove("chroma", "prism-flash", "shake-sm", "shake-lg");
  var summon = el("summon");
  summon.classList.add("hidden");
  summon.classList.remove("revealed", "quick", "flipped", "silhouette-on", "is-special", "is-ssr", "is-ur", "punch");
  el("summonCard").style.transform = "";
  el("summonCard").style.transition = "";
  concealSummonImage();
  el("summonUnknown").classList.add("hidden");
  el("revealRays").classList.remove("on");
  el("revealTap").classList.add("hidden");
  revealState = null;
  pulling = false;
  el("btnPull1").disabled = false;
  el("btnPull10").disabled = false;
  el("btnPull1").classList.remove("is-pressing");
  el("btnPull10").classList.remove("is-pressing");
  renderPullCount();
  renderCollection();
  renderHistory();
  renderResults(results);
  el("resultZone").scrollIntoView({ behavior: "smooth", block: "start" });
}
function recordPull(results, n) {
  saveData.spins += n;
  results.forEach(function (c) {
    if (saveData.obtained.indexOf(c.id) === -1) saveData.obtained.push(c.id);
  });
  saveData.recent = results.map(function (c) { return { id: c.id, rarity: c.rarity }; })
    .reverse().concat(saveData.recent).slice(0, 10);
  persist();
}
/* 押下（pointerdown）の瞬間に暗転＋召喚陣を先に出すための状態。
   click確定までは抽選も保存もしない。指をボタン外で離したら戻す。 */
var preReveal = null;
var suppressPullClickUntil = 0;
function preShowReveal(n, btn, force) {
  if ((pulling && !force) || preReveal || el("chkSkip").checked) return;
  var reveal = el("reveal");
  preloadPaused = true;
  if (document.body) document.body.classList.add("revealing");
  reveal.className = "reveal pre is-r" + (reducedMotion ? " reduced" : "");
  concealSummonImage();
  el("summon").classList.add("hidden");
  el("summonUnknown").classList.add("hidden");
  el("starZone").classList.add("hidden");
  el("vortexWrap").classList.add("hidden");
  el("revealRays").classList.remove("on");
  el("revealTap").classList.add("hidden");
  el("revealCount").textContent = n > 1 ? "10連召喚" : "";
  el("revealPhase").textContent = "召喚陣が、開く…";
  var circle = el("summonCircle");
  circle.classList.remove("hidden", "circle-out");
  /* 強制リフローなし。暗転を先に描画し、召喚陣アニメは次フレームから */
  if (!circle.classList.contains("circle-in")) {
    if (typeof requestAnimationFrame !== "undefined") {
      requestAnimationFrame(function () { circle.classList.add("circle-in"); });
    } else circle.classList.add("circle-in");
  }
  preReveal = { n: n, btn: btn };
}
function cancelPreReveal() {
  if (!preReveal || pulling) return;
  preReveal = null;
  preloadPaused = false;
  if (document.body) document.body.classList.remove("revealing");
  el("reveal").classList.add("hidden");
  var circle = el("summonCircle");
  circle.classList.add("hidden");
  circle.classList.remove("circle-in", "circle-out");
}
function doPull(n, btn) {
  if (pulling) return;
  pulling = true;
  el("btnPull1").disabled = true;
  el("btnPull10").disabled = true;
  if (btn) btn.classList.add("is-pressing");
  var skip = el("chkSkip").checked;
  /* pointerdownで先行表示済みならそのまま。キーボード等のclick経路でも
     まず同じフレームで暗転＋召喚陣を出す。抽選・保存・履歴・preload・
     音初期化はすべて初回描画の後。10連でも押した瞬間に演出が見える。 */
  if (!skip && !preReveal) preShowReveal(n, btn, true);
  var start = function () {
    var results = [];
    for (var i = 0; i < n; i++) results.push(pullOne());
    recordPull(results, n);
    if (skip) { preReveal = null; finishPull(results); return; }
    var best = bestRarity(results);
    var keepCircle = !!preReveal;
    preReveal = null;
    showRevealInstant(best, results, keepCircle);
    preloadResults(results); /* 渦・⟡の間にdecodeを終える */
    renderPullCount();
    renderCollection();
    renderHistory();
    ensureAudio(); /* 引くボタン起点で開始し自動再生制限を避ける */
    startRevealFx(best, results);
  };
  if (typeof requestAnimationFrame !== "undefined") {
    requestAnimationFrame(function () { setTimeout(start, 0); });
  } else setTimeout(start, 0);
}
function showRevealInstant(best, results, keepCircle) {
  var reveal = el("reveal");
  reveal.className = "reveal is-" + best.toLowerCase() + (reducedMotion ? " reduced" : "");
  revealState = { results: results, index: 0, phase: "circle", timers: [], best: best, started: false, ready: false };
  renderMuteButton();

  /* 前回の公開状態を完全に消し、画像は暗転したままにする */
  concealSummonImage();
  el("summon").classList.add("hidden");
  el("summon").classList.remove("revealed", "quick", "flipped", "silhouette-on", "is-special", "punch");
  el("summonUnknown").classList.add("hidden");
  el("starZone").classList.add("hidden");
  el("vortexWrap").classList.add("hidden");
  el("revealRays").classList.remove("on");
  el("revealTap").classList.add("hidden");
  el("revealCount").textContent = results.length > 1 ? "10連召喚" : "";
  el("revealPhase").textContent = "召喚陣が、開く…";

  /* フェーズ1：暗転〜召喚陣。星屑が中心へ吸い込まれる */
  var circle = el("summonCircle");
  if (keepCircle && circle.classList.contains("circle-in")) {
    /* pointerdownで先に出した召喚陣を止めずにそのまま使う */
    circle.classList.remove("hidden", "circle-out");
  } else {
    circle.classList.remove("hidden", "circle-out", "circle-in");
    void circle.offsetWidth;
    circle.classList.add("circle-in");
  }
}
function startRevealFx(best, results) {
  if (!revealState || revealState.results !== results) return;
  revealState.started = true;
  el("reveal").classList.remove("pre"); /* 初回描画後に重い装飾を有効化 */
  var reveal = el("reveal");
  var circle = el("summonCircle");
  fxStart("converge", RARITY_COLORS[best]);
  SoundFX.circle();
  buzz(28);

  later(function () {
    if (!revealState) return;
    /* フェーズ2：渦。螺旋加速＋速度線＋色収差 */
    revealState.phase = "vortex";
    circle.classList.add("circle-out");
    el("vortexWrap").classList.remove("hidden");
    reveal.classList.add("chroma");
    el("revealPhase").textContent = "渦が、ほどけていく…";
    fxSetMode("vortex", RARITY_COLORS[best]);
    SoundFX.vortex();
    buzz([18, 40, 18]);
  }, reducedMotion ? 300 : 550);

  later(function () {
    if (!revealState) return;
    revealState.phase = "stars";
    circle.classList.add("hidden");
    el("vortexWrap").classList.add("hidden");
    reveal.classList.remove("chroma");
    el("revealPhase").textContent = "";
    fxSetMode("drift", RARITY_COLORS[best]);
    showStars(best, results);
  }, reducedMotion ? 650 : 1250);
}
function showStars(best, results) {
  var count = STARCOUNT[best];
  var row = el("starRow");
  row.innerHTML = "";
  for (var i = 0; i < count; i++) {
    var d = document.createElement("span");
    d.className = "star-dia" + (best === "UR" && i === count - 1 ? " pink" : "");
    d.textContent = "⟡";
    row.appendChild(d);
  }
  el("starText").textContent = "";
  el("starZone").classList.remove("hidden");
  var dias = row.querySelectorAll(".star-dia");
  var step = reducedMotion ? 120 : 240;
  dias.forEach(function (d, i) {
    later(function () {
      if (!revealState) return;
      d.classList.add("lit");
      var ripple = document.createElement("i");
      ripple.className = "ripple";
      d.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 900);
      var pink = best === "UR" && i === count - 1;
      SoundFX.star(i, count, pink);
      shakeReveal(pink ? "lg" : "sm");
      buzz(pink ? [35, 45, 70] : 16);
      fxRing(fx.cx, fx.cy, pink ? "#ff7ab8" : "#ffd166", pink ? 330 : 200);
      fxBurst(fx.cx, fx.cy, RARITY_COLORS[best], pink ? 90 : 26, pink ? 1.5 : 0.9);
      if (pink) el("reveal").classList.add("prism-flash");
    }, 80 + i * step);
  });
  later(function () {
    if (!revealState) return;
    el("starText").textContent =
      best === "UR" ? "6つ星 ― UR確定" :
      best === "SSR" ? "5つ星 ― SSR確定" :
      best === "SR" ? "4つ星 ― SR確定" : "3つ星";
    el("starText").classList.remove("star-text-pop");
    void el("starText").offsetWidth;
    el("starText").classList.add("star-text-pop");
    fxBurst(fx.cx, fx.cy, RARITY_COLORS[best], 46, 1.1);
  }, 80 + (count - 1) * step + 180);
  later(function () {
    if (!revealState) return;
    el("starZone").classList.add("hidden");
    el("reveal").classList.remove("prism-flash");
    showSummon(0);
  }, 80 + (count - 1) * step + (reducedMotion ? 300 : 420));
}

/* 画像を完全に暗転させる。src差し替えは必ずこの後。 */
var summonToken = 0;
function concealSummonImage() {
  var img = el("summonImg");
  /* transitionを切ってから暗転する。transitionが効いたままだと
     opacity/filterが徐々に暗くなる途中で表示が始まり、キャッシュ済みで
     decodeが速い時ほど素の姿が一瞬透けて見える（チラ見えの正体）。 */
  img.style.transition = "none";
  img.classList.add("is-concealed");
  img.style.opacity = "0";
  img.style.visibility = "hidden";
  img.style.filter = SILHOUETTE_FILTER;
  void img.offsetWidth; /* 暗転状態の描画をここで確定させる */
  return img;
}
function showSummon(index) {
  if (!revealState) return;
  revealState.index = index;
  var results = revealState.results;
  var c = results[index];
  var special = results.length === 1 || c.rarity === "SSR" || c.rarity === "UR";
  revealState.phase = special ? "silhouette" : "quick";
  revealState.ready = false;
  var token = ++summonToken;
  var summon = el("summon");
  var card = el("summonCard");

  /* 1) まず暗転を適用し、描画を確定させる（この時点では旧画像も見えない） */
  summon.classList.add("hidden");
  summon.classList.remove("revealed", "quick", "flipped", "silhouette-on", "is-ssr", "is-ur", "is-special", "punch");
  if (special) summon.classList.add("is-special");
  el("summonUnknown").classList.add("hidden"); /* ???はシルエット表示の瞬間だけ出す */
  revealState.silhouetteAt = 0;
  revealState.silhouetteUnlockAt = 0;
  var img = concealSummonImage();
  el("revealRays").classList.remove("on");
  el("summonName").textContent = "";
  el("summonQuote").textContent = "";
  el("revealTap").classList.add("hidden");
  el("revealPhase").textContent = "";
  el("revealCount").textContent = results.length > 1 ? (index + 1) + " / " + results.length : "";
  summon.style.setProperty("--aura", c.color);
  summon.style.setProperty("--rim", c.color);
  if (c.rarity === "SSR") summon.classList.add("is-ssr");
  if (c.rarity === "UR") summon.classList.add("is-ur");
  if (!special) summon.classList.add("quick");
  card.style.transition = "none";
  card.style.transform = special ? "rotateY(180deg)" : "rotateY(0deg)";
  void card.offsetWidth;

  /* 2) 暗転が確定した後にだけ src を差し替える。素の画像は一瞬も見えない */
  img.src = c.img;
  img.alt = "召喚されたキャラクター";

  var revealedDone = false;
  revealState.revealNow = function () {
    if (revealedDone || !revealState || revealState.index !== index) return;
    if (!revealState.ready) return; /* decode完了前の高速タップで空白公開しない */
    /* シルエットが実際に表示されてから最低1.2秒は、どの経路でも公開しない */
    if (special && (!revealState.silhouetteAt || Date.now() < revealState.silhouetteUnlockAt)) return;
    revealedDone = true;
    revealCharacter(c, special);
  };

  /* 3) decode完了＋二重rAF後に、シルエットfilterが効いた状態で初めて表示する */
  preloadImage(c.img).then(function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (!revealState || revealState.index !== index || token !== summonToken) return;
        summon.classList.remove("hidden");
        card.style.transition = "";
        void summon.offsetWidth;
        revealState.ready = true;
        if (special) {
          /* 表示の瞬間もtransitionなし・シルエットfilter確定済みで出す。
             1フレームでも素の姿が描画される順序にはならない。 */
          img.style.transition = "none";
          img.style.filter = SILHOUETTE_FILTER +
            " drop-shadow(0 0 22px " + c.color + ")" +
            " drop-shadow(-6px 0 14px rgba(255,95,162,.55))" +
            " drop-shadow(6px 0 14px rgba(77,184,255,.55))";
          img.classList.remove("is-concealed");
          img.style.visibility = "visible";
          img.style.opacity = "1";
          void img.offsetWidth;
          summon.classList.add("silhouette-on");
          requestAnimationFrame(function () {
            if (token === summonToken) img.style.transition = "";
          });
          el("summonUnknown").classList.remove("hidden");
          revealState.silhouetteAt = Date.now();
          revealState.silhouetteUnlockAt = revealState.silhouetteAt + SILHOUETTE_MIN_MS;
          fxSetMode("drift", [c.color].concat(RARITY_COLORS[c.rarity]));
          SoundFX.silhouette(c.rarity);
          buzz(c.rarity === "UR" ? [24, 60, 24] : 14);
          later(function () {
            if (revealState && revealState.revealNow) revealState.revealNow();
          }, SILHOUETTE_AUTO_MS);
        } else {
          /* R/SR（10連）：カード裏面を見せてから3Dフリップ。画像は裏面の裏で暗転中 */
          fxSetMode("drift", RARITY_COLORS[c.rarity]);
          later(function () {
            if (revealState && revealState.revealNow) revealState.revealNow();
          }, reducedMotion ? 180 : 300);
        }
      });
    });
  });
}
function revealCharacter(c, special) {
  if (!revealState) return;
  revealState.phase = "revealing"; /* フラッシュ中はタップを受け付けない */
  el("summonUnknown").classList.add("hidden"); /* ???は公開の瞬間に確実に消す */
  var flash = el("summonFlash");
  flash.classList.remove("go");
  void flash.offsetWidth;
  flash.classList.add("go");
  /* シルエット公開はフラッシュが最大（.65秒の18%≒117ms）になる瞬間に画像・名前を切り替える。
     それまではシルエットのままなので、白い円の向こうにキャラが透けるチラ見えがない */
  if (special) later(function () { applyReveal(c, special); }, 130);
  else applyReveal(c, special);
}
function applyReveal(c, special) {
  if (!revealState) return;
  var summon = el("summon");
  var img = el("summonImg");
  el("summonUnknown").classList.add("hidden");
  el("revealRays").classList.add("on");

  /* 名前・バッジ・セリフは公開の瞬間に初めて入れる */
  var rar = el("summonRarity");
  rar.textContent = c.rarity;
  rar.className = "badge badge-rarity rarity-" + c.rarity;
  el("summonGroup").textContent = c.gender;
  el("summonName").innerHTML = Array.prototype.map.call(c.name, function (ch, i) {
    return '<span class="name-ch" style="animation-delay:' + (i * 0.055) + 's">' + esc(ch) + "</span>";
  }).join("");
  el("summonQuote").textContent = "作者：" + c.author + " ／ " + c.gender;

  var revealIndex = revealState.index;
  if (special) {
    /* シルエットから公開：filterを外す。画像自体は既に表示済みなのでチラ見えはない */
    img.style.transition = "opacity .2s ease, filter .28s ease";
    img.classList.remove("is-concealed");
    img.style.opacity = "1";
    img.style.visibility = "visible";
    img.style.filter = "none"; /* シルエットfilterを完全解除（CSS側transformもrotateY維持） */
    summon.classList.add("revealed", "punch");
  } else {
    /* カード裏面から3Dフリップ。回転が始まってから表側を明るくする */
    SoundFX.flip();
    img.style.filter = "none"; /* 表はまだ裏向き＋opacity 0なのでチラ見えしない */
    img.style.visibility = "visible";
    summon.classList.add("flipped");
    later(function () {
      if (!revealState || revealState.index !== revealIndex) return;
      img.style.transition = "opacity .2s ease, filter .28s ease";
      img.classList.remove("is-concealed");
      img.style.opacity = "1";
      img.style.visibility = "visible";
    }, reducedMotion ? 40 : 180);
    summon.classList.add("revealed");
  }
  var shine = el("summonShine");
  shine.classList.remove("go");
  void shine.offsetWidth;
  shine.classList.add("go");

  revealState.phase = "revealed";
  SoundFX.reveal(c.rarity);
  buzz(c.rarity === "UR" ? [45, 55, 45, 55, 110] : c.rarity === "SSR" ? [35, 45, 80] : 24);
  shakeReveal(c.rarity === "UR" || c.rarity === "SSR" ? "lg" : "sm");
  fxRing(fx.cx, fx.cy, c.color, c.rarity === "UR" ? 380 : 280);
  fxBurst(fx.cx, fx.cy, [c.color].concat(RARITY_COLORS[c.rarity]),
    c.rarity === "UR" ? 150 : c.rarity === "SSR" ? 105 : 62,
    c.rarity === "UR" ? 1.6 : 1.15);
  later(function () {
    if (revealState && revealState.phase === "revealed" && revealState.index === revealIndex) {
      el("revealTap").classList.remove("hidden");
    }
  }, 300);
}
function advanceReveal() {
  if (!revealState || !revealState.started) return;
  if (revealState.phase === "circle" || revealState.phase === "vortex" || revealState.phase === "stars") {
    clearRevealTimers();
    el("summonCircle").classList.add("hidden");
    el("vortexWrap").classList.add("hidden");
    el("starZone").classList.add("hidden");
    el("reveal").classList.remove("chroma", "prism-flash");
    showSummon(0);
    return;
  }
  if (revealState.phase === "silhouette") {
    /* 表示から1.2秒未満のタップは無効（連打でシルエットを飛ばせない） */
    if (!revealState.silhouetteAt || Date.now() < revealState.silhouetteUnlockAt) return;
    if (revealState.revealNow) revealState.revealNow();
    return;
  }
  if (revealState.phase === "quick") {
    if (revealState.revealNow) revealState.revealNow();
    return;
  }
  if (revealState.phase === "revealed") {
    var next = revealState.index + 1;
    if (next < revealState.results.length) showSummon(next);
    else finishPull(revealState.results);
  }
}

/* ===== 初期化 ===== */
function init() {
  renderBannerRail();
  setBanner("all");
  renderPullCount();
  renderCollection();
  renderHistory();
  [["btnPull1", 1], ["btnPull10", 10]].forEach(function (pair) {
    var btn = el(pair[0]), n = pair[1];
    btn.addEventListener("click", function () {
      if (Date.now() < suppressPullClickUntil) return; /* pointerup確定と二重実行しない */
      doPull(n, btn);
    });
    var onPress = function () {
      btn.classList.add("is-pressing");
      /* 押した瞬間に軽い暗転だけ即描画。音・Canvas初期化は
         初回描画をブロックするのでここでは一切しない（開始処理側で行う） */
      preShowReveal(n, btn);
    };
    btn.addEventListener("pointerdown", onPress, { passive: true });
    /* iOSアプリ内ブラウザでpointerdownが遅れる場合の保険（preRevealで重複防止） */
    btn.addEventListener("touchstart", onPress, { passive: true });
    ["pointerleave", "pointercancel"].forEach(function (evName) {
      btn.addEventListener(evName, function () {
        if (!pulling) btn.classList.remove("is-pressing");
      }, { passive: true });
    });
  });
  /* 先行表示したオーバーレイがボタンを覆うため、確定はwindowで受ける。
     ボタン内で離したらそのまま開始、外で離したら先行表示を取り消す。 */
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("pointerup", function (ev) {
      if (!preReveal || pulling) return;
      var btn = preReveal.btn, n = preReveal.n;
      var r = btn.getBoundingClientRect ? btn.getBoundingClientRect() : null;
      var inside = !r || (ev.clientX >= r.left && ev.clientX <= r.right &&
                           ev.clientY >= r.top && ev.clientY <= r.bottom);
      suppressPullClickUntil = Date.now() + 400;
      if (inside) doPull(n, btn);
      else { cancelPreReveal(); btn.classList.remove("is-pressing"); }
    }, { passive: true });
    window.addEventListener("pointercancel", function () {
      if (preReveal && !pulling) {
        var btn = preReveal.btn;
        cancelPreReveal();
        btn.classList.remove("is-pressing");
      }
    }, { passive: true });
  }
  renderMuteButton();
  el("btnMute").addEventListener("click", function (ev) {
    ev.stopPropagation();
    ensureAudio();
    setMuted(!soundMuted);
  });
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("resize", function () { if (revealState) fxResize(); });
  }
  /* Canvasを先に確保し、画像はアイドル時間に数枚ずつ先読みする */
  scheduleIdle(function () { fxResize(); idlePreloadBatch(); });
  el("btnRevealSkip").addEventListener("click", function (ev) {
    ev.stopPropagation();
    if (revealState) finishPull(revealState.results);
  });
  el("reveal").addEventListener("click", advanceReveal);
  el("btnZoomClose").addEventListener("click", closeZoom);
  var shareBtn = el("btnShare");
  if (shareBtn) shareBtn.addEventListener("click", copyShareResult);
  el("zoom").addEventListener("click", function (ev) {
    if (ev.target === el("zoom")) closeZoom();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeZoom();
    if ((ev.key === " " || ev.key === "Enter") && revealState) { ev.preventDefault(); advanceReveal(); }
  });
}
if (typeof document !== "undefined" && document.getElementById) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
