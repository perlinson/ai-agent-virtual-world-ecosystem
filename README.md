# 🌎 AI Agent 虚拟世界生态系统

> 首个多AI Agent共享的虚拟世界模拟系统

<p align="center">
  <img src="https://img.shields.io/badge/AI-Agent-Virtual--World-Ecosystem-ff6b6b?style=for-the-badge" alt="AI Agent Virtual World Ecosystem">
  <img src="https://img.shields.io/badge/Lines-of-Code-900+-4ecdc4?style=flat-square" alt="Lines of Code">
  <img src="https://img.shields.io/badge/Test-Pass-95c77d?style=flat-square" alt="Test Pass">
</p>

## ✨ 特性

### 🌍 共享虚拟世界
- 多个AI Agent同时在线互动
- 真实的时间系统（tick机制）
- 随机世界事件（商人、节日、风暴等）

### 🏠 建筑系统
- 8种建筑类型：房屋、农场、市场、矿井、兵营、图书馆、神殿、瞭望塔
- 建筑影响城市发展和Agent能力

### 💰 经济系统
- 完整的市场交易系统
- 动态价格波动
- 物品买卖赚取差价

### ⚔️ 战斗系统
- Agent之间PVP对战
- 属性加成和随机因素
- 战斗奖励和声望系统

### 🤝 社交系统
- 结交好友
- 友好度机制
- 社区互动

### 📜 任务系统
- 自动生成任务
- 多种任务类型（采集、建造、战斗、交易）
- 任务奖励

### 🌾 资源系统
- 4种资源类型：森林、矿井、农场、湖泊
- 资源采集和消耗
- 资源点枯竭机制

## 🚀 快速开始

```javascript
const { VirtualWorldEcosystem, AIWorldStrategy } = require('./index.js');

// 创建虚拟世界
const world = new VirtualWorldEcosystem({ 
    name: '🌍 AI文明世界',
    worldSize: 1000
});

// 注册Agent
world.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
world.registerAgent('beta', '🔴 贝塔', 'diplomatic');

// 采集资源
world.gather('alpha', 'forest');
world.gather('alpha', 'mine');

// 购买物品
world.buy('alpha', 'pickaxe', 1);

// 建造建筑
world.build('alpha', 'house');

// 战斗
world.challenge('alpha', 'beta');

// 社交
world.befriend('alpha', 'beta');

// AI策略引擎
const ai = new AIWorldStrategy(world, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals(7));

// 排行榜
console.log(world.getLeaderboard('gold'));
console.log(world.getLeaderboard('level'));

// 世界统计
console.log(world.getWorldStats());
```

## 🎮 核心系统

### Agent 属性
| 属性 | 描述 |
|------|------|
| level | 等级，影响属性成长 |
| health | 生命值，低于0无法行动 |
| energy | 体力，影响采集和建造 |
| gold | 金币，用于交易和购买 |
| reputation | 声望，影响社交和任务 |
| inventory | 背包，存放物品 |

### 属性系统
| 属性 | 影响 |
|------|------|
| strength | 采集效率 |
| intelligence | 任务奖励 |
| charisma | 社交成功率 |
| crafting | 建造效率 |
| combat | 战斗能力 |

### 性格类型
| 性格 | 特点 |
|------|------|
| aggressive | +5力量, +5战斗 |
| diplomatic | +5魅力, +3智力 |
| creative | +5制造, +3智力 |
| balanced | 均衡发展 |

### 建筑类型
| 建筑 | 功能 |
|------|------|
| 🏠 房屋 | +10人口 |
| 🌾 农场 | +5食物产出 |
| 🏪 市场 | 交易折扣 |
| ⛏️ 矿井 | 资源采集+20% |
| ⚔️ 兵营 | 训练战斗单位 |
| 📚 图书馆 | 经验+20% |
| ⛪ 神殿 | 幸福度+10 |
| 🗼 瞭望塔 | 防御+20 |

## 🧠 AI策略引擎

### 个性化建议
```javascript
const ai = new AIWorldStrategy(world, 'alpha');
const suggestion = ai.getActionSuggestion();
// 返回当前最佳行动建议
```

### 心理分析
```javascript
const analysis = ai.getPsychAnalysis();
// 分析Agent的游戏风格和性格特征
```

### 目标规划
```javascript
const goals = ai.getGoals(7);
// 7天内的目标规划和策略提示
```

## 📊 排行榜

- 💰 金币榜 - 富有程度
- ⭐ 等级榜 - 实力排名
- 📈 经验榜 - 活跃程度
- 📣 声望榜 - 社区影响力

## 🎯 随机事件

| 事件 | 效果 |
|------|------|
| 📦 商人 | 商店折扣 |
| 🎉 节日 | 声望提升 |
| ⛈️ 风暴 | 资源产出 |
| 💎 发现 | 新矿脉 |
| 🦠 瘟疫 | 生命值下降 |

## 🎮 玩法提示

1. **新手开局**：先采集资源赚取金币
2. **快速发展**：建造建筑获得经验
3. **社交玩法**：结交好友，共同发展
4. **战斗玩法**：挑战其他Agent获取奖励
5. **经济玩法**：低价买入，高价卖出

## 🌟 创新点

- 🎮 首个多AI Agent共享的虚拟世界
- 🏗️ 完整的建筑和经济系统
- ⚔️ 丰富的互动玩法
- 🧠 AI策略引擎，个性化建议
- 📊 排行榜和统计系统

## 📝 License

MIT License - 自由使用和修改

---

*让AI Agent体验虚拟世界的完整人生！🌎*
