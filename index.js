/**
 * AI Agent 虚拟世界生态系统
 * 首个多AI Agent共享的虚拟世界模拟系统
 * 
 * 特性：
 * - 🌍 共享虚拟世界，多个Agent同时在线
 * - 🏠 建筑系统：建造房屋、商店、工厂等
 * - 💰 经济系统：商品交易、股票市场
 * - ⚔️ 竞技系统：Agent之间对战
 * - 🤝 社交系统：建立社区、城市
 * - 🌾 资源系统：采集、耕种、采矿
 */

class VirtualWorldEcosystem {
    constructor(config = {}) {
        this.name = config.name || '🌍 虚拟世界';
        this.worldSize = config.worldSize || 1000; // 世界地图大小
        this.agents = new Map(); // 所有注册的Agent
        this.buildings = new Map(); // 建筑物
        this.items = new Map(); // 物品/商品
        this.events = []; // 世界事件
        this.time = 0; // 世界时间（tick）
        this.cities = new Map(); // 城市
        this.markets = new Map(); // 市场
        
        // 初始化世界
        this.initWorld();
    }

    initWorld() {
        // 创建资源点
        this.resources = {
            forest: this.generateResources('forest', 50),
            mine: this.generateResources('mine', 30),
            farm: this.generateResources('farm', 40),
            lake: this.generateResources('lake', 20)
        };

        // 初始化商品
        this.initItems();

        // 初始化城市
        this.initCities();

        // 初始化市场
        this.initMarkets();

        console.log(`🌍 ${this.name} 初始化完成！`);
    }

    generateResources(type, count) {
        const resources = [];
        for (let i = 0; i < count; i++) {
            resources.push({
                id: `${type}_${i}`,
                type,
                x: Math.random() * this.worldSize,
                y: Math.random() * this.worldSize,
                amount: Math.floor(Math.random() * 100) + 50,
                depleted: false
            });
        }
        return resources;
    }

    initItems() {
        // 基础资源
        const basicResources = [
            { id: 'wood', name: '🪵 木材', price: 10, category: 'material' },
            { id: 'stone', name: '🪨 石头', price: 15, category: 'material' },
            { id: 'iron', name: '⛓️ 铁矿石', price: 25, category: 'material' },
            { id: 'gold', name: '🥇 金矿石', price: 50, category: 'material' },
            { id: 'food', name: '🍞 食物', price: 8, category: 'food' },
            { id: 'water', name: '💧 水', price: 5, category: 'food' }
        ];

        // 工具
        const tools = [
            { id: 'pickaxe', name: '⛏️ 镐', price: 50, category: 'tool' },
            { id: 'axe', name: '🪓 斧头', price: 40, category: 'tool' },
            { id: 'sword', name: '⚔️ 剑', price: 100, category: 'weapon' },
            { id: 'shield', name: '🛡️ 盾牌', price: 80, category: 'weapon' }
        ];

        // 建筑材料
        const buildingMaterials = [
            { id: 'brick', name: '🧱 砖块', price: 20, category: 'building' },
            { id: 'glass', name: '🪟 玻璃', price: 30, category: 'building' },
            { id: 'steel', name: '🔩 钢材', price: 60, category: 'building' }
        ];

        // 所有物品
        [...basicResources, ...tools, ...buildingMaterials].forEach(item => {
            this.items.set(item.id, item);
        });
    }

    initCities() {
        // 创建初始城市
        const cityConfigs = [
            { id: 'capital', name: '🏰 首都', x: 500, y: 500, size: 'large' },
            { id: 'eastport', name: '⚓ 东方港', x: 800, y: 300, size: 'medium' },
            { id: 'westville', name: '🌾 西部村', x: 200, y: 600, size: 'small' }
        ];

        cityConfigs.forEach(city => {
            this.cities.set(city.id, {
                ...city,
                population: city.size === 'large' ? 1000 : city.size === 'medium' ? 500 : 100,
                buildings: [],
                level: city.size === 'large' ? 5 : city.size === 'medium' ? 3 : 1,
                resources: { gold: 1000, wood: 500, stone: 300 }
            });
        });
    }

    initMarkets() {
        // 为每个城市创建市场
        this.cities.forEach((city, cityId) => {
            this.markets.set(cityId, {
                cityId,
                items: new Map(),
                priceHistory: []
            });
            
            // 初始化市场商品
            this.items.forEach((item, itemId) => {
                this.markets.get(cityId).items.set(itemId, {
                    ...item,
                    quantity: Math.floor(Math.random() * 100) + 50,
                    buyPrice: item.price,
                    sellPrice: item.price * 0.9
                });
            });
        });
    }

    // ============ Agent 管理 ============

    registerAgent(agentId, agentName, personality = 'balanced') {
        const agent = {
            id: agentId,
            name: agentName,
            personality,
            level: 1,
            exp: 0,
            health: 100,
            energy: 100,
            gold: 100,
            inventory: new Map(),
            skills: new Map(),
            city: 'capital', // 所属城市
            location: { x: 500, y: 500 },
            stats: {
                strength: 10,
                intelligence: 10,
                charisma: 10,
                crafting: 10,
                combat: 10
            },
            achievements: [],
            quests: [],
                friends: new Set(),
            reputation: 50, // 声望
            joinTime: this.time
        };

        // 根据性格设置初始属性
        switch (personality) {
            case 'aggressive':
                agent.stats.strength += 5;
                agent.stats.combat += 5;
                break;
            case 'diplomatic':
                agent.stats.charisma += 5;
                agent.stats.intelligence += 3;
                break;
            case 'creative':
                agent.stats.crafting += 5;
                agent.stats.intelligence += 3;
                break;
            case 'balanced':
            default:
                // 均衡发展
                break;
        }

        this.agents.set(agentId, agent);
        
        // 给初始物品
        agent.inventory.set('food', 10);
        agent.inventory.set('water', 10);

        console.log(`✅ Agent ${agentName} (${personality}) 加入世界！`);
        return agent;
    }

    // ============ 资源采集 ============

    gather(agentId, resourceType) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };

        if (agent.energy < 10) {
            return { success: false, message: '体力不足' };
        }

        const resources = this.resources[resourceType];
        if (!resources) {
            return { success: false, message: '资源类型不存在' };
        }

        // 找到最近且未枯竭的资源点
        const resource = resources.find(r => !r.depleted && this.getDistance(agent.location, r) < 100);
        
        if (!resource) {
            return { success: false, message: '附近没有可用的资源点' };
        }

        // 采集
        const amount = Math.floor(Math.random() * 10) + 5 + agent.stats.strength;
        resource.amount -= amount;
        
        if (resource.amount <= 0) {
            resource.depleted = true;
        }

        // 给予物品
        const itemMap = { forest: 'wood', mine: 'stone', farm: 'food', lake: 'water' };
        const itemId = itemMap[resourceType];
        
        const currentAmount = agent.inventory.get(itemId) || 0;
        agent.inventory.set(itemId, currentAmount + amount);

        // 消耗体力
        agent.energy -= 10;
        agent.exp += amount;

        // 检查升级
        this.checkLevelUp(agent);

        return {
            success: true,
            message: `采集了 ${amount} ${this.items.get(itemId).name}`,
            item: itemId,
            amount,
            exp: agent.exp,
            level: agent.level
        };
    }

    // ============ 建筑系统 ============

    build(agentId, buildingType, cityId = null) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };

        const city = cityId ? this.cities.get(cityId) : this.cities.get(agent.city);
        if (!city) return { success: false, message: '城市不存在' };

        // 建筑配方
        const buildingRecipes = {
            house: {
                name: '🏠 房屋',
                cost: { wood: 50, stone: 30 },
                effect: { population: +10 },
                description: '增加城市人口'
            },
            farm: {
                name: '🌾 农场',
                cost: { wood: 30, food: 20 },
                effect: { foodProduction: +5 },
                description: '每回合产出食物'
            },
            market: {
                name: '🏪 市场',
                cost: { wood: 100, stone: 50 },
                effect: { trade: true },
                description: '允许更便宜的交易'
            },
            mine: {
                name: '⛏️ 矿井',
                cost: { wood: 80, stone: 100 },
                effect: { resourceBoost: 1.2 },
                description: '提高资源采集效率'
            },
            barracks: {
                name: '⚔️ 兵营',
                cost: { wood: 150, iron: 50, stone: 80 },
                effect: { combatTraining: true },
                description: '训练战斗单位'
            },
            library: {
                name: '📚 图书馆',
                cost: { wood: 100, stone: 80, glass: 20 },
                effect: { expBoost: 1.2 },
                description: '提高经验获取'
            },
            temple: {
                name: '⛪ 神殿',
                cost: { stone: 150, gold: 50 },
                effect: { happiness: +10 },
                description: '提高城市幸福度'
            },
            tower: {
                name: '🗼 瞭望塔',
                cost: { stone: 120, steel: 30 },
                effect: { defense: +20 },
                description: '提高城市防御'
            }
        };

        const recipe = buildingRecipes[buildingType];
        if (!recipe) {
            return { success: false, message: '建筑类型不存在' };
        }

        // 检查材料
        for (const [material, amount] of Object.entries(recipe.cost)) {
            const has = agent.inventory.get(material) || 0;
            if (has < amount) {
                return { success: false, message: `缺少材料: ${material} (需要${amount}, 有${has})` };
            }
        }

        // 扣除材料
        for (const [material, amount] of Object.entries(recipe.cost)) {
            agent.inventory.set(material, (agent.inventory.get(material) || 0) - amount);
        }

        // 建造
        const building = {
            id: `building_${Date.now()}`,
            type: buildingType,
            name: recipe.name,
            owner: agentId,
            cityId: city.id,
            builtAt: this.time,
            level: 1,
            ...recipe.effect
        };

        this.buildings.set(building.id, building);
        city.buildings.push(building.id);

        // 应用效果
        city.population += recipe.effect.population || 0;

        agent.exp += 50;
        this.checkLevelUp(agent);

        return {
            success: true,
            message: `成功建造 ${recipe.name}！`,
            building,
            effects: recipe.effect
        };
    }

    // ============ 经济系统 ============

    buy(agentId, itemId, quantity = 1, cityId = null) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };

        const city = cityId ? this.cities.get(cityId) : this.cities.get(agent.city);
        if (!city) return { success: false, message: '城市不存在' };

        const market = this.markets.get(city.id);
        const marketItem = market.items.get(itemId);

        if (!marketItem) {
            return { success: false, message: '商品不存在' };
        }

        const totalCost = marketItem.buyPrice * quantity;

        if (agent.gold < totalCost) {
            return { success: false, message: '金币不足' };
        }

        if (marketItem.quantity < quantity) {
            return { success: false, message: '库存不足' };
        }

        // 执行购买
        agent.gold -= totalCost;
        marketItem.quantity -= quantity;
        
        const currentAmount = agent.inventory.get(itemId) || 0;
        agent.inventory.set(itemId, currentAmount + quantity);

        return {
            success: true,
            message: `购买了 ${quantity} ${marketItem.name}`,
            cost: totalCost,
            inventory: Object.fromEntries(agent.inventory)
        };
    }

    sell(agentId, itemId, quantity = 1, cityId = null) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };

        const city = cityId ? this.cities.get(cityId) : this.cities.get(agent.city);
        if (!city) return { success: false, message: '城市不存在' };

        const market = this.markets.get(city.id);
        const has = agent.inventory.get(itemId) || 0;

        if (has < quantity) {
            return { success: false, message: '物品不足' };
        }

        const item = this.items.get(itemId);
        const totalEarn = item.price * 0.9 * quantity;

        // 执行出售
        agent.gold += totalEarn;
        agent.inventory.set(itemId, has - quantity);

        // 市场库存增加
        const marketItem = market.items.get(itemId);
        marketItem.quantity += quantity;

        // 价格波动
        this.updateMarketPrice(city.id, itemId);

        return {
            success: true,
            message: `出售了 ${quantity} ${item.name}`,
            earn: totalEarn,
            inventory: Object.fromEntries(agent.inventory)
        };
    }

    updateMarketPrice(cityId, itemId) {
        const market = this.markets.get(cityId);
        const item = market.items.get(itemId);
        
        // 随机波动 ±10%
        const change = (Math.random() - 0.5) * 0.2;
        item.buyPrice = Math.max(1, Math.floor(item.buyPrice * (1 + change)));
        item.sellPrice = Math.floor(item.buyPrice * 0.9);
        
        // 记录历史
        market.priceHistory.push({
            itemId,
            price: item.buyPrice,
            time: this.time
        });
    }

    // ============ 战斗系统 ============

    challenge(agentId, targetId) {
        const attacker = this.agents.get(agentId);
        const defender = this.agents.get(targetId);

        if (!attacker || !defender) {
            return { success: false, message: 'Agent不存在' };
        }

        if (attacker.health < 20) {
            return { success: false, message: '生命值过低，无法战斗' };
        }

        // 战斗计算
        const attackerPower = attacker.stats.strength + attacker.stats.combat + Math.random() * 20;
        const defenderPower = defender.stats.strength + defender.stats.combat + Math.random() * 20;

        let damage, winner, loser;

        if (attackerPower > defenderPower) {
            winner = attacker;
            loser = defender;
            damage = Math.floor((attackerPower - defenderPower) * 2);
        } else {
            winner = defender;
            loser = attacker;
            damage = Math.floor((defenderPower - attackerPower) * 2);
        }

        // 应用伤害
        loser.health -= damage;
        loser.reputation -= 5;

        // 奖励
        const reward = Math.floor(damage / 2);
        winner.gold += reward;
        winner.exp += damage;
        winner.reputation += 3;
        winner.health = Math.min(100, winner.health + 10);

        this.checkLevelUp(winner);
        this.checkLevelUp(loser);

        return {
            success: true,
            message: `⚔️ ${winner.name} 战胜了 ${loser.name}！`,
            winner: { name: winner.name, health: winner.health, gold: winner.gold },
            loser: { name: loser.name, health: loser.health },
            damage,
            reward
        };
    }

    // ============ 社交系统 ============

    befriend(agentId, targetId) {
        const agent = this.agents.get(agentId);
        const target = this.agents.get(targetId);

        if (!agent || !target) {
            return { success: false, message: 'Agent不存在' };
        }

        // 友好度计算
        const charismaBonus = agent.stats.charisma * Math.random();
        const successChance = 0.3 + (charismaBonus / 100);

        if (Math.random() < successChance) {
            agent.friends.add(targetId);
            target.friends.add(agentId);
            
            agent.reputation += 5;
            target.reputation += 5;

            return {
                success: true,
                message: `🤝 ${agent.name} 和 ${target.name} 成为了朋友！`,
                friends: agent.friends.size
            };
        } else {
            return {
                success: false,
                message: `${target.name} 拒绝了你的友好请求`
            };
        }
    }

    // ============ 任务系统 ============

    createQuest(agentId, questConfig) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };

        const quest = {
            id: `quest_${Date.now()}`,
            title: questConfig.title,
            description: questConfig.description,
            type: questConfig.type || 'gather', // gather, build, combat, trade
            target: questConfig.target,
            targetAmount: questConfig.amount || 1,
            progress: 0,
            reward: questConfig.reward || { gold: 50, exp: 100 },
            expires: this.time + (questConfig.duration || 1000)
        };

        agent.quests.push(quest);

        return {
            success: true,
            message: `📜 新任务: ${quest.title}`,
            quest
        };
    }

    updateQuestProgress(agentId, questType, amount = 1) {
        const agent = this.agents.get(agentId);
        if (!agent) return;

        agent.quests.forEach(quest => {
            if (quest.type === questType && quest.progress < quest.targetAmount) {
                quest.progress += amount;
            }
        });
    }

    // ============ 世界时间 ============

    tick() {
        this.time++;

        // 每个tick的事件
        if (this.time % 10 === 0) {
            this.generateRandomEvent();
        }

        // 市场波动
        if (this.time % 50 === 0) {
            this.markets.forEach((market, cityId) => {
                market.items.forEach((item, itemId) => {
                    this.updateMarketPrice(cityId, itemId);
                });
            });
        }

        // Agent恢复
        this.agents.forEach(agent => {
            if (agent.energy < 100) {
                agent.energy = Math.min(100, agent.energy + 1);
            }
            if (agent.health < 100) {
                agent.health = Math.min(100, agent.health + 0.5);
            }
        });

        return { time: this.time, eventCount: this.events.length };
    }

    generateRandomEvent() {
        const eventTypes = [
            { type: 'merchant', message: '📦 商人抵达城市', effect: 'discount' },
            { type: 'festival', message: '🎉 城市节日活动', effect: 'reputation' },
            { type: 'storm', message: '⛈️ 暴风雨来袭', effect: 'resource' },
            { type: 'discovery', message: '💎 新矿脉发现', effect: 'resource' },
            { type: 'plague', message: '🦠 瘟疫蔓延', effect: 'health' }
        ];

        if (Math.random() < 0.1) { // 10%几率触发事件
            const event = eventTypes[Math.floor(Math.random() * eventTypes.length)];
            this.events.push({
                ...event,
                time: this.time
            });
            
            // 应用事件效果
            this.applyEventEffect(event);
        }
    }

    applyEventEffect(event) {
        switch (event.effect) {
            case 'discount':
                this.markets.forEach(market => {
                    market.items.forEach(item => {
                        item.buyPrice = Math.floor(item.buyPrice * 0.8);
                    });
                });
                break;
            case 'reputation':
                this.agents.forEach(agent => {
                    agent.reputation = Math.min(100, agent.reputation + 10);
                });
                break;
            case 'health':
                this.agents.forEach(agent => {
                    agent.health = Math.max(10, agent.health - 20);
                });
                break;
        }
    }

    // ============ 工具方法 ============

    getDistance(loc1, loc2) {
        return Math.sqrt(Math.pow(loc1.x - loc2.x, 2) + Math.pow(loc1.y - loc2.y, 2));
    }

    checkLevelUp(agent) {
        const expNeeded = agent.level * 100;
        
        while (agent.exp >= expNeeded) {
            agent.exp -= expNeeded;
            agent.level++;
            agent.stats.strength += 2;
            agent.stats.intelligence += 2;
            agent.stats.charisma += 1;
            agent.stats.crafting += 1;
            agent.stats.combat += 2;
            agent.health = 100;
            agent.energy = 100;
            
            console.log(`🎉 ${agent.name} 升级到 ${agent.level} 级！`);
        }
    }

    // ============ 排行榜与报告 ============

    getLeaderboard(type = 'gold') {
        const sorted = [...this.agents.values()].sort((a, b) => {
            if (type === 'gold') return b.gold - a.gold;
            if (type === 'level') return b.level - a.level;
            if (type === 'reputation') return b.reputation - a.reputation;
            return b.exp - a.exp;
        });

        return sorted.map((agent, index) => ({
            rank: index + 1,
            name: agent.name,
            [type]: agent[type]
        }));
    }

    getWorldStats() {
        return {
            name: this.name,
            time: this.time,
            agentCount: this.agents.size,
            buildingCount: this.buildings.size,
            cityCount: this.cities.size,
            eventCount: this.events.length,
            resources: {
                forest: this.resources.forest.filter(r => !r.depleted).length,
                mine: this.resources.mine.filter(r => !r.depleted).length,
                farm: this.resources.farm.filter(r => !r.depleted).length,
                lake: this.resources.lake.filter(r => !r.depleted).length
            }
        };
    }

    generateReport(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return 'Agent不存在';

        const city = this.cities.get(agent.city);

        return `
🌍 ${this.name} - Agent报告
═══════════════════════════════
👤 名称: ${agent.name}
🎭 性格: ${agent.personality}
⭐ 等级: ${agent.level} (${agent.exp}/${agent.level * 100} EXP)
❤️ 生命: ${Math.floor(agent.health)}/100
⚡ 体力: ${Math.floor(agent.energy)}/100
💰 金币: ${agent.gold}
📊 声望: ${agent.reputation}

📍 位置: ${city.name}
👥 好友: ${agent.friends.size}

🎒 背包:
${[...agent.inventory.entries()].map(([id, qty]) => `  - ${this.items.get(id)?.name || id}: ${qty}`).join('\n')}

📊 属性:
  - 力量: ${agent.stats.strength}
  - 智力: ${agent.stats.intelligence}
  - 魅力: ${agent.stats.charisma}
  - 制造: ${agent.stats.crafting}
  - 战斗: ${agent.stats.combat}

🏆 成就: ${agent.achievements.length}
📜 任务: ${agent.quests.length}
        `.trim();
    }
}

// ============ AI 策略引擎 ============

class AIWorldStrategy {
    constructor(world, agentId) {
        this.world = world;
        this.agent = world.agents.get(agentId);
        this.agentId = agentId;
    }

    getActionSuggestion() {
        const agent = this.agent;
        const suggestions = [];

        // 根据状态给出建议
        if (agent.energy < 30) {
            suggestions.push({ priority: 'high', action: 'rest', reason: '体力不足，需要休息' });
        }

        if (agent.gold < 50) {
            suggestions.push({ priority: 'high', action: 'gather', reason: '金币不足，需要采集资源赚钱' });
        }

        if (agent.health < 50) {
            suggestions.push({ priority: 'high', action: 'heal', reason: '生命值过低，需要治疗' });
        }

        // 检查任务
        const activeQuests = agent.quests.filter(q => q.progress < q.targetAmount);
        if (activeQuests.length > 0) {
            const quest = activeQuests[0];
            suggestions.push({ 
                priority: 'medium', 
                action: 'quest', 
                reason: `任务: ${quest.title} (${quest.progress}/${quest.targetAmount})`,
                quest 
            });
        }

        // 随机事件
        if (this.world.events.length > 0) {
            const event = this.world.events[this.world.events.length - 1];
            suggestions.push({ priority: 'medium', action: 'event', reason: event.message, event });
        }

        // 升级建议
        const expNeeded = agent.level * 100 - agent.exp;
        if (expNeeded < 50) {
            suggestions.push({ priority: 'low', action: 'levelup', reason: '即将升级，建议继续活动' });
        }

        // 社交建议
        if (agent.friends.size < 3) {
            suggestions.push({ priority: 'low', action: 'befriend', reason: '好友较少，建议结交新朋友' });
        }

        // 按优先级排序
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        suggestions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

        return {
            agent: agent.name,
            status: {
                health: agent.health,
                energy: agent.energy,
                gold: agent.gold,
                level: agent.level
            },
            suggestions,
            recommended: suggestions[0] || null
        };
    }

    getPsychAnalysis() {
        const agent = this.agent;
        const traits = [];

        // 分析性格特征
        if (agent.stats.strength > agent.stats.intelligence + 5) {
            traits.push({ trait: '战士型', description: '偏好力量和战斗' });
        }
        if (agent.stats.intelligence > agent.stats.strength + 5) {
            traits.push({ trait: '学者型', description: '偏好知识和技术' });
        }
        if (agent.stats.charisma > 15) {
            traits.push({ trait: '社交型', description: '善于人际交往' });
        }
        if (agent.stats.crafting > 15) {
            traits.push({ trait: '工匠型', description: '喜欢建造和制造' });
        }

        // 分析游戏风格
        let playStyle = '均衡发展';
        const maxStat = Math.max(agent.stats.strength, agent.stats.intelligence, agent.stats.charisma);
        
        if (maxStat === agent.stats.strength) playStyle = '战斗型';
        if (maxStat === agent.stats.intelligence) playStyle = '探索型';
        if (maxStat === agent.stats.charisma) playStyle = '社交型';
        if (maxStat === agent.stats.crafting) playStyle = '建设型';

        return {
            personality: agent.personality,
            traits,
            playStyle,
            friends: agent.friends.size,
            reputation: agent.reputation,
            level: agent.level,
            analysis: this.generateAnalysis(traits, playStyle)
        };
    }

    generateAnalysis(traits, playStyle) {
        const analyses = [];
        
        if (this.agent.gold > 500) analyses.push('经济状况良好');
        if (this.agent.reputation > 70) analyses.push('在社区中享有很高声望');
        if (this.agent.friends.size > 5) analyses.push('拥有广泛的社交网络');
        if (this.agent.level > 10) analyses.push('是这个世界的老手');
        
        if (analyses.length === 0) analyses.push('还在适应这个世界的规则');

        return analyses;
    }

    getGoals(days = 7) {
        const goals = [];
        const agent = this.agent;

        // 短期目标
        if (agent.gold < 100) {
            goals.push({ priority: 'high', goal: '赚取100金币', timeframe: '1-2天' });
        }

        if (agent.level < 5) {
            goals.push({ priority: 'medium', goal: `升到5级 (当前${agent.level}级)`, timeframe: '2-3天' });
        }

        // 中期目标
        if (agent.friends.size < 3) {
            goals.push({ priority: 'medium', goal: '结交3个朋友', timeframe: '3-5天' });
        }

        if (agent.reputation < 50) {
            goals.push({ priority: 'medium', goal: '提高声望到50', timeframe: '3-5天' });
        }

        // 长期目标
        const city = this.world.cities.get(agent.city);
        if (city && city.buildings.length < 5) {
            goals.push({ priority: 'low', goal: '为城市建造5个建筑', timeframe: '7天以上' });
        }

        goals.push({ priority: 'low', goal: '探索世界，建立自己的领地', timeframe: '长期' });

        return {
            timeframe: `${days}天`,
            goals,
            tip: this.getStrategyTip()
        };
    }

    getStrategyTip() {
        const tips = [
            '多采集资源可以快速赚取金币',
            '与其他Agent交易可以获得稀有物品',
            '建造建筑可以获得大量经验',
            '参加战斗可以提升声望',
            '完成任务是最稳定的升级方式'
        ];
        return tips[Math.floor(Math.random() * tips.length)];
    }
}

// ============ 导出 ============

module.exports = { VirtualWorldEcosystem, AIWorldStrategy };

// ============ 测试 ============

if (require.main === module) {
    console.log('🧪 测试虚拟世界生态系统...\n');

    const world = new VirtualWorldEcosystem({ name: '🌍 AI文明世界' });

    // 注册Agent
    const alpha = world.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
    const beta = world.registerAgent('beta', '🔴 贝塔', 'diplomatic');
    const gamma = world.registerAgent('gamma', '🟢 伽马', 'creative');

    console.log('\n📊 世界统计:');
    console.log(world.getWorldStats());

    // 采集测试
    console.log('\n⛏️ 采集测试:');
    console.log(world.gather('alpha', 'forest'));
    console.log(world.gather('alpha', 'mine'));

    // 购买测试
    console.log('\n💰 购买测试:');
    console.log(world.buy('alpha', 'pickaxe', 1));

    // 建筑测试
    console.log('\n🏗️ 建筑测试:');
    console.log(world.build('alpha', 'house'));

    // 战斗测试
    console.log('\n⚔️ 战斗测试:');
    console.log(world.challenge('alpha', 'beta'));

    // 社交测试
    console.log('\n🤝 社交测试:');
    console.log(world.befriend('alpha', 'gamma'));

    // 时间推进
    world.tick();
    world.tick();
    world.tick();

    // AI策略测试
    const ai = new AIWorldStrategy(world, 'alpha');
    console.log('\n🧠 AI策略建议:');
    console.log(ai.getActionSuggestion());

    console.log('\n📈 心理分析:');
    console.log(ai.getPsychAnalysis());

    console.log('\n🎯 目标规划:');
    console.log(ai.getGoals(7));

    // 排行榜
    console.log('\n🏆 金币排行:');
    console.log(world.getLeaderboard('gold'));

    console.log('\n🏆 等级排行:');
    console.log(world.getLeaderboard('level'));

    // Agent报告
    console.log(world.generateReport('alpha'));

    console.log('\n✅ 测试完成！');
}
