# 持通原入宋 · 熙宁十年徐州夜堤

**[▶ 在线放映](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#film)　·　[分章目录](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#toc)　·　[七扇纠错实验](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#lab)　·　[下载原片](https://raw.githubusercontent.com/bjtu-ai-com-2026/xuzhou-night-dike/main/film.mp4)　·　[中文字幕](film.srt)**

[![徐州城外，洪水沿着点起灯火的长堤奔涌。点击观看短片](cover.jpg)](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#film)

东段要决堤，三百援兵却全去了西段。城头收到了一道格式正确的假命令。

七天前，林信还在大学里上《通信原理》。如今他站在北宋徐州的城墙上，手边只有团扇、灯笼、漏刻和鼓。这部 **8 分 13 秒** 的教学短片，跟着他从第一道堤信走到系统失灵的雨夜。

## 分章观看

点击时间即可跳到对应片段。

时间 | 章节 | 观影线索
--- | --- | ---
[00:00](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=0) | 三百援兵去了哪里 | 东段告急，西段却亮起了求援灯。先记住这盏灯。
[00:40](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=40) | 五十八分钟的快马 | 林信从大学课堂醒来，发现守堤最缺的是时间。
[01:40](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=100) | 十六道堤信 | 四段堤，各有四种险情。只许问四次是或否，怎样指明东南段管涌？
[02:24](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=144) | 雨夜试灯 | 让王二提灯走远。雨雾使灯变暗，民居的窗灯却会凭空添出一道令。
[03:17](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=197) | 七扇汉明谱 | 四把消息扇再添三把校验扇。留意哪两排的红扇变成了单数。
[04:17](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=257) | 角楼接力 | 每一站先纠错再转发。多送几把扇子要花时间，怎样权衡速度和可靠性？
[05:24](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=324) | 真假灯令 | 洪峰到了。码字即使完全合法，发信的也可能是窗边的一盏灯。
[06:15](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=375) | 雾中三声鼓 | 光路中断，鼓声接力。天亮后，林信又给灯号加上了哪些规矩？
[07:12](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#t=432) | 黄楼一问 | 拿走现代机器，通信原理还剩什么？

## 雨夜团扇链

在 **03:58** 暂停，试着解出片中的问题。甲排红扇为双数，乙、丙两排为单数。假设只翻错一把，应该翻回哪把？

[打开互动实验](https://bjtu-ai-com-2026.github.io/xuzhou-night-dike/#lab)，点任意一把扇子模拟误读。依次试完七个位置，再同时翻错两把，看看接收端为什么会误判。

<details>
<summary>展开核对推理</summary>

按片中排列，甲、乙、丙三排的权重分别为 4、2、1。乙、丙两排异常，合计 3，指向第三把。这个结论依赖于最多一位出错的假设。普通 (7,4) 汉明码无法可靠地区分一位错误和两位错误。

</details>

## 片后讨论

- 若每位独立出错的概率为 0.1，四位全部正确的概率约为 65.61%。七位中至多一位出错的概率约为 85.03%。代价是每四位消息要多发三位。
- 假如窗灯恰好发出合法码字，奇偶校验会发现吗？同步头有助于识别信号起点，却不能证明发信人的身份。
- 如果整段光路都被大雾遮住，增加校验位还能解决问题吗？回看 **06:15** 的鼓声。

## 作品与文件

本片以熙宁十年徐州抗洪为背景，人物穿越、通信方案和试验数据用于教学演绎。片中估算值不作为历史实测资料。

原片为 [film.mp4](film.mp4)（1280 × 720，24 fps，H.264 / AAC），画面已有中文字幕。[film.vtt](film.vtt) 由同名 SRT 字幕转换，供浏览器按需开启。封面取自本片分镜。

下载仓库后，在目录运行 `python -m http.server 8000`，打开 [本地放映页](http://localhost:8000/)。页面无需安装前端依赖。

延伸阅读 · [《持通原入宋 · 第十七道军令》](https://bjtu-ai-com-2026.github.io/song17/#toc)
