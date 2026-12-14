import type { ProjectId, SiteContent } from "./types";

type AtlasId = ProjectId | SiteContent["sideProject"]["id"];
type Demo = {
  topic: string;
  controls: string[];
  description: string;
  details?: string[];
};

export const atlasZh: Record<AtlasId, Demo> = {
  "nutri-flow": {
    topic: "食物分割",
    controls: ["全图", "牛排", "番茄", "香菜", "生姜"],
    description: "餐盘展示了模型的四项预测。点选食材，对照 FoodSeg103 的原始标注。",
    details: [
      "模型预测为牛排，与数据集标注一致。原图中，牛排占据了餐盘中央的大部分区域。",
      "模型预测为番茄，与数据集标注一致。照片里的几块番茄分布在不同位置，属于同一类别。",
      "这片绿叶对应 FoodSeg103 的 cilantro mint 类别，模型给出了相同的预测。",
      "模型预测为生姜，数据集标注为生菜。点「查看项目」，可以在原图右上方找到这块区域。"
    ],
  },
  sentinel: {
    topic: "告警去重",
    controls: ["数据库离线", "恢复消费"],
    description: "在本地演练中，数据库恢复后，系统用 5.23 秒处理了 21 条消息，去除 1 条重复告警，创建了 20 份案件。",
  },
  "objective-testing": {
    topic: "扩散模型",
    controls: ["偏移 +0.01", "匹配亮度", "逐步校正"],
    description: "对比同一种子下的 DDPM 样本。每组生成一万张图计算特征距离（FD），数值越低越好。",
  },
  "jet-pt": {
    topic: "粒子喷注",
    controls: ["含热背景", "仅看喷注"],
    description: "两束金色粒子从碰撞点飞出。切换蓝色背景粒子，观察喷注轮廓。轨迹为原理示意。",
  },
  psdiffusion: {
    topic: "人像生成",
    controls: ["流光", "日冕", "花影"],
    description: "保留面部轮廓，改变发丝和装饰。这组点云用来演示风格变化，论文原图见正文链接。",
  },
  "starfall-circuit": {
    topic: "星烬回路",
    controls: ["巡航", "超频", "Q 星爆"],
    description: "飞行状态示意。游戏中，穿过弹幕触发超频后，按 Q 可消耗剩余时间，释放星爆。",
  },
};

export const atlasEn: Record<AtlasId, Demo> = {
  "nutri-flow": {
    topic: "Food labels",
    controls: ["All", "Steak", "Tomato", "Cilantro", "Ginger"],
    description: "This plate illustrates four model predictions. Select an ingredient to compare it with the FoodSeg103 annotation.",
    details: [
      "The model and dataset both identify the largest region at the center of the original photo as steak.",
      "The model identified several separate pieces of tomato as one class, matching the dataset label.",
      "The model identified these leaves as cilantro mint, the same category used in FoodSeg103.",
      "The model predicted ginger. FoodSeg103 labels this region as lettuce. See the upper right of the photo in the project."
    ],
  },
  sentinel: {
    topic: "Alert replay",
    controls: ["Database offline", "Resume processing"],
    description: "In a local drill, 21 messages included one duplicate. After recovery the queue drained in 5.23 seconds, creating 20 cases.",
  },
  "objective-testing": {
    topic: "DDPM samples",
    controls: ["+0.01 bias", "Brightness", "Step correction"],
    description: "Compare DDPM samples from the same seed. Feature distance (FD) uses 10,000 images per run. Lower is better.",
  },
  "jet-pt": {
    topic: "Particle jets",
    controls: ["With background", "Jets only"],
    description: "Two gold jets emerge from the collision. Hide the blue background particles to isolate the jets in this illustration.",
  },
  psdiffusion: {
    topic: "Portrait styles",
    controls: ["Starlight", "Corona", "Blossom"],
    description: "Keep the profile fixed as the hair and details change. This point cloud illustrates the idea. See the paper for model outputs.",
  },
  "starfall-circuit": {
    topic: "Starfall Circuit",
    controls: ["Cruise", "Overdrive", "Q · Burst"],
    description: "Flight mode preview. In the game, dash through incoming fire to activate Overdrive, then spend the time left on a burst with Q.",
  },
};
