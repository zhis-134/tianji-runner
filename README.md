# 天际疾跑 · Tianji Runner

使用 Three.js 编写的 3D 网页跑酷游戏。海滨城市、跨海大桥、日落与夜景构成连续变化的跑道。

## 在线试玩与源码

- [在线试玩](https://zhis-134.github.io/tianji-runner/)
- [GitHub 源码](https://github.com/zhis-134/tianji-runner)
- [Gitee 源码](https://gitee.com/zyhg123223/tianji-runner)

![游戏画面](assets/screenshot.jpg)

## 游戏特色

- 三车道变道、二段跳、空中翻滚、滑铲与快速下落。
- 弹射板、无敌冲刺、障碍和断裂跑道。
- 金币收集、装扮解锁、本地最高纪录。
- 角色肢体动画、动态围巾、实时光影和昼夜场景。
- 键盘与手机滑动操作，内置玩法说明。
- 交付页面是包含引擎与逻辑的单个 HTML 文件，可离线运行。

## 操作

| 按键 | 动作 |
| --- | --- |
| 空格或 Enter | 开始 |
| ←、→ 或 A、D | 左右换道 |
| ↑、W 或空格 | 跳跃与二段跳 |
| ↓ 或 S | 滑铲与快速下落 |
| P 或 Esc | 暂停与继续 |
| F | 全屏 |
| M | 音效开关 |

## 本地运行

下载仓库并解压，使用支持 WebGL 的浏览器打开 `index.html` 即可，无需安装依赖。

也可以在项目目录运行以下命令，然后打开 http://localhost:4173 。

```sh
python -m http.server 4173
```

## 修改与重新构建

模块源码放在 `src`，修改后使用 Node.js 运行构建脚本。

```sh
node scripts/build.cjs
```

此命令将本地 Three.js、许可证、样式和游戏模块合并为根目录的 `index.html`，无需下载 npm 依赖。

| 路径 | 用途 |
| --- | --- |
| `index.html` | 可直接打开的完整游戏 |
| `src/ui.html` | 页面与样式模板 |
| `src/common.js` | 公共工具和基础场景 |
| `src/world.js` | 环境与城市 |
| `src/hero.js` | 角色建模与动作 |
| `src/obstacles.js` | 跑道、障碍与收集物 |
| `src/play.js` | 状态、输入与游戏逻辑 |
| `vendor/` | Three.js 及其许可证 |
| `scripts/build.cjs` | 零依赖构建脚本 |
| `assets/screenshot.jpg` | 游戏画面 |

GitHub Pages 使用 `main` 分支的根目录发布。

## 许可证

项目自身代码以 MIT 许可证开源。Three.js 的版权声明保留在 `vendor/THREE-LICENSE.txt` 以及构建后的 HTML 文件内。GitHub 与 Gitee 发布相同的源代码。
