---
Last Updated: 2026-04-15 20:10 (JST)
Version: V1
---

# GA4 MCP 設定ガイド（Cursor連携）

このガイドに従って設定すると、Cursorのチャットで日本語でGA4データを分析できるようになります。

---

## 現在の状態

- [x] `analytics-mcp` インストール済み（v0.2.0）
- [x] `~/.cursor/mcp.json` に設定追加済み
- [x] **Google Cloud 認証設定** 完了
  - プロジェクトID: `thermal-beach-493411-d9`
  - サービスアカウント: `ga4-reader@thermal-beach-493411-d9.iam.gserviceaccount.com`
  - GA4プロパティID: `405951712`

---

## STEP 1: Google Cloud プロジェクトの用意

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. 上部のプロジェクト選択で **「新しいプロジェクト」** を作成
   - プロジェクト名: `ga4-mcp-cursor`（なんでもOK）
3. 作成したプロジェクトを選択し、**プロジェクトIDをメモする**
   - 例: `ga4-mcp-cursor-123456`

---

## STEP 2: APIを有効化

Google Cloud Console の左メニュー → **「APIとサービス」** → **「ライブラリ」** で以下2つを検索して有効化：

1. **Google Analytics Admin API** → 「有効にする」
2. **Google Analytics Data API** → 「有効にする」

---

## STEP 3: サービスアカウントを作成してJSONキーをダウンロード

1. 左メニュー → **「IAMと管理」** → **「サービスアカウント」**
2. **「サービスアカウントを作成」** をクリック
   - 名前: `ga4-mcp-reader`（なんでもOK）
   - ロール: **「閲覧者」** を選択
3. 作成したサービスアカウントをクリック → **「キー」タブ** → **「鍵を追加」** → **「新しい鍵を作成」**
4. 形式: **JSON** を選択して **「作成」**
5. ダウンロードされたJSONファイルを以下の場所に移動・保存：

```
C:\Users\ppppa\Documents\ga4-credentials.json
```

---

## STEP 4: GA4にサービスアカウントを追加

1. [GA4管理画面](https://analytics.google.com/) を開く
2. 左下 **「管理」** → **「プロパティのアクセス管理」**
3. **「＋」** → **「ユーザーを追加」**
4. メールアドレス欄に、STEP3で作ったサービスアカウントのメールを入力
   - 形式: `ga4-mcp-reader@プロジェクトID.iam.gserviceaccount.com`
5. ロール: **「閲覧者」** を選択して保存

---

## STEP 5: mcp.jsonのプロジェクトIDを更新

`C:\Users\ppppa\.cursor\mcp.json` を開いて、以下の箇所を変更：

```json
"GOOGLE_PROJECT_ID": "YOUR_GCP_PROJECT_ID"
```

↓ STEP1でメモしたプロジェクトIDに変更

```json
"GOOGLE_PROJECT_ID": "ga4-mcp-cursor-123456"
```

---

## STEP 6: Cursorを再起動して確認

1. Cursorを完全に閉じて再起動
2. チャットで以下を試す：

```
analytics-mcpサーバーが使えるか確認して
```

```
昨日のページビュー数を教えて
```

---

## 使えるようになったら聞けること（例）

| 質問例 | 内容 |
|--------|------|
| 先週のユーザー数は？ | 週次トラフィック |
| 流入元トップ5を教えて | 集客チャネル分析 |
| 直帰率が高いページはどれ？ | 改善ポイント発見 |
| コンバージョンの推移を分析して | 成果計測 |
| リアルタイムの訪問者数は？ | リアルタイムレポート |
| 過去6ヶ月のトレンドをまとめて | 長期分析 |

---

## トラブルシューティング

**「認証エラー」が出る場合**
→ STEP3のJSONファイルのパスが正しいか確認。`C:\Users\ppppa\Documents\ga4-credentials.json` にあるか確認。

**「権限がない」エラーが出る場合**
→ STEP4でGA4にサービスアカウントのメールアドレスを追加したか確認。

**MCPが表示されない場合**
→ Cursorを完全に再起動。Settings → Tools & MCP で `google-analytics` が有効になっているか確認。
