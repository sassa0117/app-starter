# app-starter

Expo React Native テンプレートリポジトリ。新しいアプリはこのテンプレートからクローンして別リポで始める。

## 技術スタック
- Expo SDK 54 / React Native
- Expo Router v6（ファイルベースルーティング）
- TypeScript
- SQLite + Drizzle ORM（ローカルDB）
- Zustand v5（状態管理）
- expo-haptics / @expo/vector-icons

## 使い方
1. このリポをテンプレートとしてGitHubで新規リポ作成
2. `git clone` してローカルに落とす
3. `app.json` の `name`, `slug`, `extra.eas.projectId` を変更
4. `npm install`
5. `npx expo start` で開発開始

## テーマ
3種類のテーマを内蔵。設定画面から切り替え可能。
- **Pastel Sky**（デフォルト）- ポケモンスリープ風パステル
- **Warm Natural** - 暖色系ナチュラル
- **Cool Dark** - ダークモード
