# tmn-tetris-240704

> **Status**: 🎨 DESIGNING

## 概要

ブラウザ上で遊べるテトリスゲームアプリケーション。ピースの操作、スコア管理、ハイスコア記録を提供します。

## 機能

- [ ] ゲームプレイ
- [ ] ピース移動
- [ ] ピース回転
- [ ] ラインクリア
- [ ] スコア計算
- [ ] ハイスコア保存
- [ ] ゲームオーバー判定
- [ ] レベル管理

## 画面

| パス | 画面名 | 説明 |
|------|--------|------|
| `/` | ホーム画面 | ゲーム開始、ハイスコア、ゲーム説明を表示 |
| `/game` | ゲーム画面 | テトリスのメインゲーム画面。ゲームボード、現在のスコア、次のピースを表示 |

## データ

### GameState

| フィールド | 型 | 説明 |
|-----------|-----|------|
| board | array | 現在のゲームボードの状態を表す2次元配列 |
| currentPiece | object | 現在落下中のテトロミノのデータ |
| score | number | 現在のゲームスコア |
| level | number | 現在のゲームレベル |
| isGameOver | boolean | ゲームオーバー状態かどうか |

### HighScore

| フィールド | 型 | 説明 |
|-----------|-----|------|
| scores | array | ハイスコアの履歴 |

## 認証

なし

---

## Tech Stack

- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS + shadcn/ui
- Database: localStorage (ブラウザストレージ)
- Hosting: Vercel
