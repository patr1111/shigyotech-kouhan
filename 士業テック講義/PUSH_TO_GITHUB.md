# GitHub への公開手順

コミットは済んでいます。あとは **GitHub でリポジトリを作成** してから、以下を実行してください。

## 1. GitHub でリポジトリを作成

1. https://github.com/new を開く
2. **Repository name**: `shigyotech-kouhan`（任意の名前でOK）
3. **Public** を選択
4. **Add a README file** は**チェックしない**（既にローカルにあります）
5. **Create repository** をクリック

## 2. リモートを追加して push

GitHub で作成したリポジトリの URL に合わせて、どちらか一方を実行してください。

**あなたの GitHub ユーザー名が `shigyotech` の場合：**

```powershell
cd "c:\Users\ppppa\Desktop\test_cursor"
git remote add origin https://github.com/shigyotech/shigyotech-kouhan.git
git branch -M main
git push -u origin main
```

**ユーザー名が違う場合**（`YOUR_USERNAME` を実際の名前に置き換え）：

```powershell
cd "c:\Users\ppppa\Desktop\test_cursor"
git remote add origin https://github.com/YOUR_USERNAME/shigyotech-kouhan.git
git branch -M main
git push -u origin main
```

> 既に `origin` を追加している場合は、先に `git remote remove origin` を実行してください。

## 3. Markdown の閲覧

push が完了すると、次の URL で Markdown がレンダリングされて表示されます。

- トップ: `https://github.com/あなたのユーザー名/shigyotech-kouhan`
- 本文: `https://github.com/あなたのユーザー名/shigyotech-kouhan/blob/main/士業テック_後半.md`

---

**補足**: GitHub CLI（`gh`）を使う場合は、先に [GitHub CLI のインストール](https://cli.github.com/) をしてから、同じフォルダで以下を実行できます。

```powershell
gh auth login
gh repo create shigyotech-kouhan --public --source=. --remote=origin --push
```
