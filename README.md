
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>周易起卦</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Microsoft YaHei', sans-serif;
            background-color: #f5f5f5;
            color: #333;
            line-height: 1.6;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f5f5f5"/><path d="M0,50 L100,50 M50,0 L50,100" stroke="%23e0e0e0" stroke-width="1"/></svg>');
        }
        
        .container {
            max-width: 900px;
            margin: 20px auto;
            padding: 30px;
            background-color: white;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            position: relative;
            overflow: hidden;
        }
        
        .container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 6px;
            background: linear-gradient(90deg, #8B4513, #D2B48C, #8B4513);
        }
        
        h1 {
            text-align: center;
            color: #8B4513;
            margin-bottom: 30px;
            font-size: 32px;
            font-weight: bold;
            text-shadow: 1px 1px 2px rgba(139, 69, 19, 0.2);
        }
        
        .intro {
            text-align: center;
            margin-bottom: 40px;
            padding: 25px;
            background-color: #f9f9f9;
            border-radius: 8px;
            border-left: 4px solid #8B4513;
        }
        
        .intro p {
            margin-bottom: 10px;
            font-size: 16px;
        }
        
        .divination-section {
            margin-bottom: 50px;
        }
        
        .method-selector {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .method-btn {
            padding: 12px 24px;
            margin: 0 15px;
            border: 2px solid #8B4513;
            background-color: white;
            color: #8B4513;
            border-radius: 6px;
            cursor: pointer;
            font-size: 16px;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .method-btn:hover {
            background-color: #8B4513;
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(139, 69, 19, 0.3);
        }
        
        .method-btn.active {
            background-color: #8B4513;
            color: white;
        }
        
        .divination-area {
            text-align: center;
            padding: 40px;
            background-color: #f9f9f9;
            border-radius: 8px;
            margin-bottom: 30px;
            border: 1px solid #e0e0e0;
        }
        
        .hexagram-display {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 30px 0;
            padding: 20px;
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .trigram {
            display: flex;
            flex-direction: column;
            margin: 0 20px;
            position: relative;
        }
        
        .trigram::before {
            content: attr(data-type);
            position: absolute;
            top: -25px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 14px;
            color: #8B4513;
            font-weight: bold;
        }
        
        .trigram::after {
            content: attr(data-name);
            position: absolute;
            bottom: -30px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 14px;
            color: #8B4513;
            font-weight: bold;
        }
        
        .yao {
            width: 80px;
            height: 12px;
            margin: 8px 0;
            border-radius: 6px;
            transition: all 0.3s ease;
        }
        
        .yao.old-yang {
            background-color: white;
            border: 2px solid #8B4513;
        }
        
        .yao.young-yang {
            background-color: #8B4513;
        }
        
        .yao.old-yin {
            background-color: white;
            border: 2px solid #8B4513;
            position: relative;
        }
        
        .yao.old-yin::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 25px;
            height: 8px;
            background-color: #8B4513;
            border-radius: 3px;
        }
        
        .yao.young-yin {
            background-color: #8B4513;
            position: relative;
        }
        
        .yao.young-yin::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 25px;
            height: 12px;
            background-color: white;
            border-radius: 3px;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .result-section {
            margin-top: 40px;
            padding: 30px;
            background-color: #f9f9f9;
            border-radius: 8px;
            border: 1px solid #e0e0e0;
        }
        
        .hexagram-header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #8B4513;
        }
        
        .hexagram-name {
            font-size: 28px;
            font-weight: bold;
            color: #8B4513;
            margin-bottom: 10px;
        }
        
        .hexagram-number {
            color: #666;
            font-size: 16px;
        }
        
        .change-notice {
            background-color: #FFF8DC;
            padding: 20px;
            border-left: 4px solid #FFD700;
            margin: 20px 0;
            border-radius: 0 8px 8px 0;
        }
        
        .interpretation {
            margin-top: 30px;
            line-height: 1.8;
        }
        
        .interpretation h3 {
            color: #8B4513;
            margin-bottom: 15px;
            font-size: 18px;
            border-bottom: 1px solid #e0e0e0;
            padding-bottom: 8px;
        }
        
        .interpretation p {
            margin-bottom: 20px;
            text-align: justify;
            font-size: 16px;
        }
        
        .yao-texts {
            margin: 20px 0;
        }
        
        .yao-item {
            padding: 12px;
            margin-bottom: 10px;
            background-color: white;
            border-radius: 6px;
            border-left: 4px solid #8B4513;
            transition: all 0.3s ease;
        }
        
        .yao-item:hover {
            transform: translateX(5px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .yao-item.old {
            background-color: #FFF8DC;
            border-left-color: #FFD700;
            font-weight: bold;
        }
        
        .history-section {
            margin-top: 50px;
            padding: 30px;
            background-color: #f9f9f9;
            border-radius: 8px;
            border: 1px solid #e0e0e0;
        }
        
        .history-section h3 {
            color: #8B4513;
            margin-bottom: 20px;
            font-size: 18px;
            text-align: center;
        }
        
        .history-list {
            max-height: 300px;
            overflow-y: auto;
        }
        
        .history-item {
            padding: 15px;
            margin-bottom: 10px;
            background-color: white;
            border-radius: 6px;
            border-left: 4px solid #8B4513;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .history-item:hover {
            transform: translateX(5px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .history-item .hexagram-info {
            font-weight: bold;
            color: #8B4513;
        }
        
        .history-item .date {
            font-size: 12px;
            color: #666;
            margin-top: 5px;
        }
        
        .clear-history {
            margin-top: 20px;
            padding: 8px 16px;
            background-color: #8B4513;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s ease;
        }
        
        .clear-history:hover {
            background-color: #6B3410;
        }
        
        .footer {
            text-align: center;
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 14px;
        }
        
        .footer p {
            margin-bottom: 5px;
        }
        
        @media (max-width: 768px) {
            .container {
                margin: 10px;
                padding: 20px;
            }
            
            h1 {
                font-size: 24px;
            }
            
            .method-btn {
                margin: 5px;
                padding: 10px 16px;
                font-size: 14px;
            }
            
            .divination-area {
                padding: 20px;
            }
            
            .hexagram-display {
                flex-direction: column;
            }
            
            .trigram {
                margin: 10px 0;
            }
            
            .trigram::after {
                bottom: -25px;
            }
            
            .yao {
                width: 60px;
                height: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>周易起卦</h1>
        
        <div style="text-align: right; margin-bottom: 20px;">
            <button id="helpBtn" style="padding: 8px 16px; background-color: #8B4513; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;">帮助提示</button>
        </div>
        
        <div class="intro">
            <p>周易是中国传统的占卜经典，通过起卦可以获得对当前局势的启示。</p>
            <p>请选择起卦方法，然后点击开始起卦。</p>
        </div>
        
        <div class="divination-section">
            <div class="method-selector">
                <button class="method-btn active" data-method="coin">铜钱起卦</button>
                <button class="method-btn" data-method="random">随机起卦</button>
            </div>
            
            <div class="divination-area">
                <h3>起卦结果</h3>
                <div class="hexagram-display" id="hexagramDisplay">
                    <!-- 卦象将在这里显示 -->
                </div>
                <button class="method-btn" id="startDivination" style="margin-top: 30px;">开始起卦</button>
            </div>
        </div>
        
        <div class="result-section" id="resultSection" style="display: none;">
            <div class="hexagram-header">
                <div class="hexagram-name" id="hexagramName"></div>
                <div class="hexagram-number" id="hexagramNumber"></div>
            </div>
            
            <div class="change-notice" id="changeNotice" style="display: none;">
                <p>此卦有变爻，变卦为：<span id="changedHexagramName"></span></p>
            </div>
            
            <div class="interpretation">
                <h3>卦辞</h3>
                <p id="hexagramText"></p>
                
                <h3>爻辞</h3>
                <div class="yao-texts" id="yaoTexts"></div>
                
                <h3>解读</h3>
                <p id="interpretationText"></p>
            </div>
        </div>
        
        <div class="history-section">
            <h3>起卦历史</h3>
            <div class="history-list" id="historyList">
                <!-- 历史记录将在这里显示 -->
            </div>
            <button class="clear-history" id="clearHistory">清空历史</button>
        </div>
        
        <div class="footer">
            <p>周易起卦工具 © 2026</p>
            <p>本工具仅供参考，请勿过度依赖</p>
        </div>
    </div>
    
    <!-- 帮助提示模态框 -->
    <div id="helpModal" style="display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0,0,0,0.4);">
        <div style="background-color: #fefefe; margin: 15% auto; padding: 30px; border: 1px solid #888; width: 80%; max-width: 600px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2 style="color: #8B4513; font-size: 20px;">使用帮助</h2>
                <button id="closeHelp" style="color: #aaa; font-size: 28px; font-weight: bold; cursor: pointer;">&times;</button>
            </div>
            
            <div style="line-height: 1.8;">
                <h3 style="color: #8B4513; margin-top: 20px; margin-bottom: 10px;">颜色含义</h3>
                <ul style="margin-left: 20px; margin-bottom: 20px;">
                    <li><strong>棕色实线</strong>：少阳爻（—）- 不变爻</li>
                    <li><strong>棕色实线带白杠</strong>：少阴爻（--）- 不变爻</li>
                    <li><strong>白色带棕框</strong>：老阳爻（—）- 变爻（会变成阴爻）</li>
                    <li><strong>白色带棕框带棕杠</strong>：老阴爻（--）- 变爻（会变成阳爻）</li>
                </ul>
                
                <h3 style="color: #8B4513; margin-top: 20px; margin-bottom: 10px;">如何判断变卦</h3>
                <ul style="margin-left: 20px; margin-bottom: 20px;">
                    <li>变爻会有<strong>脉冲动画效果</strong>，在视觉上更加突出</li>
                    <li>变爻的爻辞会以<strong>黄色背景</strong>显示</li>
                    <li>如果存在变爻，结果区域会显示"此卦有变爻，变卦为：XXX"的提示信息</li>
                </ul>
                
                <h3 style="color: #8B4513; margin-top: 20px; margin-bottom: 10px;">起卦方法</h3>
                <ul style="margin-left: 20px; margin-bottom: 20px;">
                    <li><strong>铜钱起卦</strong>：模拟传统的铜钱摇卦方法</li>
                    <li><strong>随机起卦</strong>：使用随机算法生成卦象</li>
                </ul>
                
                <h3 style="color: #8B4513; margin-top: 20px; margin-bottom: 10px;">历史记录</h3>
                <p style="margin-bottom: 10px;">网站会保存最近10次的起卦记录，您可以点击历史记录查看详情。</p>
            </div>
        </div>
    </div>
    
    <script>
        document.addEventListener('DOMContentLoaded', function() {
        // 六十四卦信息（完整版）
        const hexagrams = [
            {
                number: 1,
                name: "乾卦",
                text: "元亨利贞。",
                interpretation: "乾为天，象征刚健、主动。此卦大吉，预示着事物的开始和发展，充满生机和希望。在事业上，象征着积极进取，可获成功；在人际关系上，象征着领导能力和影响力；在感情上，象征着热情和主动。",
                yao: [
                    "初九：潜龙勿用。",
                    "九二：见龙在田，利见大人。",
                    "九三：君子终日乾乾，夕惕若厉，无咎。",
                    "九四：或跃在渊，无咎。",
                    "九五：飞龙在天，利见大人。",
                    "上九：亢龙有悔。"
                ]
            },
            {
                number: 2,
                name: "坤卦",
                text: "元亨，利牝马之贞。君子有攸往，先迷后得主，利西南得朋，东北丧朋。安贞吉。",
                interpretation: "坤为地，象征柔顺、包容。此卦强调顺应自然，保持柔顺之德，终能获得吉祥。在事业上，象征着稳健发展，需要耐心等待时机；在人际关系上，象征着包容和合作；在感情上，象征着温柔和忠诚。",
                yao: [
                    "初六：履霜，坚冰至。",
                    "六二：直方大，不习无不利。",
                    "六三：含章可贞，或从王事，无成有终。",
                    "六四：括囊，无咎无誉。",
                    "六五：黄裳，元吉。",
                    "上六：龙战于野，其血玄黄。"
                ]
            },
            {
                number: 3,
                name: "屯卦",
                text: "元亨利贞，勿用有攸往，利建侯。",
                interpretation: "屯为水雷，象征初生、困难。此卦表示事物初创阶段，虽有困难但充满希望，宜耐心等待时机。在事业上，象征着创业初期的艰辛，需要坚定信念；在人际关系上，象征着新的开始，需要谨慎处理；在感情上，象征着初恋或新的关系，需要用心经营。",
                yao: [
                    "初九：磐桓，利居贞，利建侯。",
                    "六二：屯如邅如，乘马班如，匪寇婚媾，女子贞不字，十年乃字。",
                    "六三：即鹿无虞，惟入于林中，君子几不如舍，往吝。",
                    "六四：乘马班如，求婚媾，往吉无不利。",
                    "九五：屯其膏，小贞吉，大贞凶。",
                    "上六：乘马班如，泣血涟如。"
                ]
            },
            {
                number: 4,
                name: "蒙卦",
                text: "亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞。",
                interpretation: "蒙为山水，象征启蒙、教育。此卦强调学习的重要性，需要诚心求教，才能获得真正的智慧。在事业上，象征着需要学习和成长，不断提升自己；在人际关系上，象征着需要虚心请教他人；在感情上，象征着需要相互理解和包容。",
                yao: [
                    "初六：发蒙，利用刑人，用说桎梏，以往吝。",
                    "九二：包蒙，吉。纳妇吉，子克家。",
                    "六三：勿用取女，见金夫，不有躬，无攸利。",
                    "六四：困蒙，吝。",
                    "六五：童蒙，吉。",
                    "上九：击蒙，不利为寇，利御寇。"
                ]
            },
            {
                number: 5,
                name: "需卦",
                text: "有孚，光亨，贞吉。利涉大川。",
                interpretation: "需为水天，象征等待、需待。此卦提醒人们在时机未成熟时要耐心等待，保持诚信，最终会获得成功。在事业上，象征着需要等待合适的机会，不可急躁；在人际关系上，象征着需要真诚对待他人；在感情上，象征着需要耐心培养，不可急于求成。",
                yao: [
                    "初九：需于郊，利用恒，无咎。",
                    "九二：需于沙，小有言，终吉。",
                    "九三：需于泥，致寇至。",
                    "六四：需于血，出自穴。",
                    "九五：需于酒食，贞吉。",
                    "上六：入于穴，有不速之客三人来，敬之终吉。"
                ]
            },
            {
                number: 6,
                name: "讼卦",
                text: "有孚窒，惕中吉，终凶。利见大人，不利涉大川。",
                interpretation: "讼为天水，象征争讼、冲突。此卦提醒人们要避免争端，保持警惕，寻求公正的解决方式。在事业上，象征着可能会遇到纠纷，需要谨慎处理；在人际关系上，象征着可能会有矛盾，需要沟通解决；在感情上，象征着可能会有争吵，需要相互理解。",
                yao: [
                    "初六：不永所事，小有言，终吉。",
                    "九二：不克讼，归而逋，其邑人三百户，无眚。",
                    "六三：食旧德，贞厉，终吉，或从王事，无成。",
                    "九四：不克讼，复即命，渝安贞，吉。",
                    "九五：讼元吉。",
                    "上九：或锡之鞶带，终朝三褫之。"
                ]
            },
            {
                number: 7,
                name: "师卦",
                text: "贞，丈人吉，无咎。",
                interpretation: "师为地水师，象征军队、战争。此卦强调正义之战的重要性，需要有经验的领导者。在事业上，象征着团队合作，需要有能力的领导；在人际关系上，象征着需要团结协作；在感情上，象征着需要相互支持。",
                yao: [
                    "初六：师出以律，否臧凶。",
                    "九二：在师中，吉无咎，王三锡命。",
                    "六三：师或舆尸，凶。",
                    "六四：师左次，无咎。",
                    "六五：田有禽，利执言，无咎。长子帅师，弟子舆尸，贞凶。",
                    "上六：大君有命，开国承家，小人勿用。"
                ]
            },
            {
                number: 8,
                name: "比卦",
                text: "吉。原筮元永贞，无咎。不宁方来，后夫凶。",
                interpretation: "比为水地比，象征亲密、团结。此卦强调人际关系的重要性，需要真诚相待。在事业上，象征着合作共赢，需要与他人建立良好关系；在人际关系上，象征着需要相互信任；在感情上，象征着需要相互依赖。",
                yao: [
                    "初六：有孚比之，无咎。有孚盈缶，终来有它吉。",
                    "六二：比之自内，贞吉。",
                    "六三：比之匪人。",
                    "六四：外比之，贞吉。",
                    "九五：显比，王用三驱，失前禽。邑人不诫，吉。",
                    "上六：比之无首，凶。"
                ]
            },
            {
                number: 9,
                name: "小畜卦",
                text: "亨。密云不雨，自我西郊。",
                interpretation: "小畜为风天小畜，象征积蓄、等待。此卦表示力量尚小，需要积累和等待时机。在事业上，象征着需要积累经验和资源；在人际关系上，象征着需要广结善缘；在感情上，象征着需要慢慢培养。",
                yao: [
                    "初九：复自道，何其咎？吉。",
                    "九二：牵复，吉。",
                    "九三：舆说辐，夫妻反目。",
                    "六四：有孚，血去惕出，无咎。",
                    "九五：有孚挛如，富以其邻。",
                    "上九：既雨既处，尚德载，妇贞厉。月几望，君子征凶。"
                ]
            },
            {
                number: 10,
                name: "履卦",
                text: "履虎尾，不咥人，亨。",
                interpretation: "履为天泽履，象征行走、实践。此卦提醒人们要谨慎行事，如履薄冰。在事业上，象征着需要谨慎决策，稳步前进；在人际关系上，象征着需要谨慎言行；在感情上，象征着需要小心经营。",
                yao: [
                    "初九：素履，往无咎。",
                    "九二：履道坦坦，幽人贞吉。",
                    "六三：眇能视，跛能履，履虎尾，咥人，凶。武人为于大君。",
                    "九四：履虎尾，愬愬终吉。",
                    "九五：夬履，贞厉。",
                    "上九：视履考祥，其旋元吉。"
                ]
            },
            {
                number: 11,
                name: "泰卦",
                text: "小往大来，吉亨。",
                interpretation: "泰为地天泰，象征通达、和谐。此卦表示天地交泰，万物通泰。在事业上，象征着顺利发展，合作共赢；在人际关系上，象征着和谐相处；在感情上，象征着美满幸福。",
                yao: [
                    "初九：拔茅茹，以其汇，征吉。",
                    "九二：包荒，用冯河，不遐遗，朋亡，得尚于中行。",
                    "九三：无平不陂，无往不复，艰贞无咎，勿恤其孚，于食有福。",
                    "六四：翩翩不富，以其邻，不戒以孚。",
                    "六五：帝乙归妹，以祉元吉。",
                    "上六：城复于隍，勿用师，自邑告命，贞吝。"
                ]
            },
            {
                number: 12,
                name: "否卦",
                text: "否之匪人，不利君子贞，大往小来。",
                interpretation: "否为天地否，象征闭塞、不通。此卦表示天地不交，万物闭塞。在事业上，象征着困难重重，需要谨慎应对；在人际关系上，象征着沟通不畅；在感情上，象征着关系紧张。",
                yao: [
                    "初六：拔茅茹，以其汇，贞吉亨。",
                    "六二：包承，小人吉，大人否亨。",
                    "六三：包羞。",
                    "九四：有命无咎，畴离祉。",
                    "九五：休否，大人吉，其亡其亡，系于苞桑。",
                    "上九：倾否，先否后喜。"
                ]
            },
            {
                number: 13,
                name: "同人卦",
                text: "同人于野，亨。利涉大川，利君子贞。",
                interpretation: "同人为天火同人，象征团结、合作。此卦表示志同道合，齐心协力。在事业上，象征着团队合作，共同发展；在人际关系上，象征着广结善缘；在感情上，象征着志同道合。",
                yao: [
                    "初九：同人于门，无咎。",
                    "六二：同人于宗，吝。",
                    "九三：伏戎于莽，升其高陵，三岁不兴。",
                    "九四：乘其墉，弗克攻，吉。",
                    "九五：同人，先号啕而后笑，大师克相遇。",
                    "上九：同人于郊，无悔。"
                ]
            },
            {
                number: 14,
                name: "大有卦",
                text: "元亨。",
                interpretation: "大有为火天大有，象征富有、丰收。此卦表示万物亨通，收获丰厚。在事业上，象征着成功发达，财富积累；在人际关系上，象征着广受欢迎；在感情上，象征着幸福美满。",
                yao: [
                    "初九：无交害，匪咎，艰则无咎。",
                    "九二：大车以载，有攸往，无咎。",
                    "九三：公用亨于天子，小人弗克。",
                    "九四：匪其彭，无咎。",
                    "六五：厥孚交如，威如，吉。",
                    "上九：自天祐之，吉无不利。"
                ]
            },
            {
                number: 15,
                name: "谦卦",
                text: "亨，君子有终。",
                interpretation: "谦为地山谦，象征谦虚、礼让。此卦强调谦虚的重要性，谦虚使人受益。在事业上，象征着谦虚谨慎，不断进步；在人际关系上，象征着礼让他人；在感情上，象征着互相尊重。",
                yao: [
                    "初六：谦谦君子，用涉大川，吉。",
                    "六二：鸣谦，贞吉。",
                    "九三：劳谦，君子有终，吉。",
                    "六四：无不利，撝谦。",
                    "六五：不富以其邻，利用侵伐，无不利。",
                    "上六：鸣谦，利用行师，征邑国。"
                ]
            },
            {
                number: 16,
                name: "豫卦",
                text: "利建侯行师。",
                interpretation: "豫为雷地豫，象征欢乐、愉悦。此卦表示心情愉悦，行动顺利。在事业上，象征着计划成功，行动顺利；在人际关系上，象征着和谐欢乐；在感情上，象征着幸福快乐。",
                yao: [
                    "初六：鸣豫，凶。",
                    "六二：介于石，不终日，贞吉。",
                    "六三：盱豫，悔，迟有悔。",
                    "九四：由豫，大有得，勿疑，朋盍簪。",
                    "六五：贞疾，恒不死。",
                    "上六：冥豫，成有渝，无咎。"
                ]
            },
            {
                number: 17,
                name: "随卦",
                text: "元亨利贞，无咎。",
                interpretation: "随为泽雷随，象征随从、顺应。此卦表示顺应时势，随从正道。在事业上，象征着顺应趋势，跟随领导；在人际关系上，象征着友好相处；在感情上，象征着相互依恋。",
                yao: [
                    "初九：官有渝，贞吉，出门交有功。",
                    "六二：系小子，失丈夫。",
                    "六三：系丈夫，失小子，随有求得，利居贞。",
                    "九四：随有获，贞凶，有孚在道，以明，何咎。",
                    "九五：孚于嘉，吉。",
                    "上六：拘系之，乃从维之，王用亨于西山。"
                ]
            },
            {
                number: 18,
                name: "蛊卦",
                text: "元亨，利涉大川。先甲三日，后甲三日。",
                interpretation: "蛊为山风蛊，象征整治、改革。此卦表示需要整治弊端，改革创新。在事业上，象征着整顿秩序，改革创新；在人际关系上，象征着化解矛盾；在感情上，象征着修复关系。",
                yao: [
                    "初六：干父之蛊，有子，考无咎，厉终吉。",
                    "九二：干母之蛊，不可贞。",
                    "九三：干父之蛊，小有悔，无大咎。",
                    "六四：裕父之蛊，往见吝。",
                    "六五：干父之蛊，用誉。",
                    "上九：不事王侯，高尚其事。"
                ]
            },
            {
                number: 19,
                name: "临卦",
                text: "元亨利贞，至于八月有凶。",
                interpretation: "临为地泽临，象征莅临、监督。此卦表示领导视察，监督指导。在事业上，象征着领导有方，管理得当；在人际关系上，象征着关心他人；在感情上，象征着关怀备至。",
                yao: [
                    "初九：咸临，贞吉。",
                    "九二：咸临，吉无不利。",
                    "六三：甘临，无攸利，既忧之，无咎。",
                    "六四：至临，无咎。",
                    "六五：知临，大君之宜，吉。",
                    "上六：敦临，吉无咎。"
                ]
            },
            {
                number: 20,
                name: "观卦",
                text: "盥而不荐，有孚颙若。",
                interpretation: "观为风地观，象征观察、审视。此卦表示观察事物，审视自身。在事业上，象征着观察形势，审时度势；在人际关系上，象征着观察他人；在感情上，象征着审视关系。",
                yao: [
                    "初六：童观，小人无咎，君子吝。",
                    "六二：窥观，利女贞。",
                    "六三：观我生，进退。",
                    "六四：观国之光，利用宾于王。",
                    "九五：观我生，君子无咎。",
                    "上九：观其生，君子无咎。"
                ]
            },
            {
                number: 21,
                name: "噬嗑卦",
                text: "亨，利用狱。",
                interpretation: "噬嗑为火雷噬嗑，象征咬合、审判。此卦表示解决问题，明辨是非。在事业上，象征着解决困难，明辨是非；在人际关系上，象征着调解纠纷；在感情上，象征着解决矛盾。",
                yao: [
                    "初九：屦校灭趾，无咎。",
                    "六二：噬肤灭鼻，无咎。",
                    "六三：噬腊肉，遇毒，小吝，无咎。",
                    "九四：噬干胏，得金矢，利艰贞，吉。",
                    "六五：噬干肉，得黄金，贞厉，无咎。",
                    "上九：何校灭耳，凶。"
                ]
            },
            {
                number: 22,
                name: "贲卦",
                text: "亨，小利有攸往。",
                interpretation: "贲为山火贲，象征装饰、美化。此卦表示修饰自己，美化环境。在事业上，象征着注重形象，美化产品；在人际关系上，象征着礼貌待人；在感情上，象征着浪漫温馨。",
                yao: [
                    "初九：贲其趾，舍车而徒。",
                    "六二：贲其须。",
                    "九三：贲如濡如，永贞吉。",
                    "六四：贲如皤如，白马翰如，匪寇婚媾。",
                    "六五：贲于丘园，束帛戋戋，吝，终吉。",
                    "上九：白贲，无咎。"
                ]
            },
            {
                number: 23,
                name: "剥卦",
                text: "不利有攸往。",
                interpretation: "剥为山地剥，象征剥落、衰退。此卦表示事物衰退，需要谨慎。在事业上，象征着事业衰退，需要保守；在人际关系上，象征着关系疏远；在感情上，象征着感情冷淡。",
                yao: [
                    "初六：剥床以足，蔑贞凶。",
                    "六二：剥床以辨，蔑贞凶。",
                    "六三：剥之，无咎。",
                    "六四：剥床以肤，凶。",
                    "六五：贯鱼，以宫人宠，无不利。",
                    "上九：硕果不食，君子得舆，小人剥庐。"
                ]
            },
            {
                number: 24,
                name: "复卦",
                text: "亨。出入无疾，朋来无咎。反复其道，七日来复，利有攸往。",
                interpretation: "复为地雷复，象征回复、复兴。此卦表示事物复兴，充满希望。在事业上，象征着事业复兴，东山再起；在人际关系上，象征着和好如初；在感情上，象征着破镜重圆。",
                yao: [
                    "初九：不远复，无祗悔，元吉。",
                    "六二：休复，吉。",
                    "六三：频复，厉无咎。",
                    "六四：中行独复。",
                    "六五：敦复，无悔。",
                    "上六：迷复，凶，有灾眚。用行师，终有大败，以其国君凶，至于十年不克征。"
                ]
            },
            {
                number: 25,
                name: "无妄卦",
                text: "元亨利贞。其匪正有眚，不利有攸往。",
                interpretation: "无妄为天雷无妄，象征无妄、真实。此卦表示真实无妄，顺应自然。在事业上，象征着脚踏实地，实事求是；在人际关系上，象征着真诚相待；在感情上，象征着真心实意。",
                yao: [
                    "初九：无妄往，吉。",
                    "六二：不耕获，不菑畬，则利有攸往。",
                    "六三：无妄之灾，或系之牛，行人之得，邑人之灾。",
                    "九四：可贞，无咎。",
                    "九五：无妄之疾，勿药有喜。",
                    "上九：无妄行，有眚，无攸利。"
                ]
            },
            {
                number: 26,
                name: "大畜卦",
                text: "利贞，不家食吉，利涉大川。",
                interpretation: "大畜为山天大畜，象征积蓄、畜养。此卦表示积蓄力量，培养人才。在事业上，象征着积累经验，培养人才；在人际关系上，象征着广结善缘；在感情上，象征着培养感情。",
                yao: [
                    "初九：有厉，利己。",
                    "九二：舆说輹。",
                    "九三：良马逐，利艰贞，曰闲舆卫，利有攸往。",
                    "六四：童牛之牿，元吉。",
                    "六五：豮豕之牙，吉。",
                    "上九：何天之衢，亨。"
                ]
            },
            {
                number: 27,
                name: "颐卦",
                text: "贞吉。观颐，自求口实。",
                interpretation: "颐为山雷颐，象征颐养、保养。此卦表示颐养身心，自求口实。在事业上，象征着自我提升，充实自己；在人际关系上，象征着关心他人；在感情上，象征着相互关怀。",
                yao: [
                    "初九：舍尔灵龟，观我朵颐，凶。",
                    "六二：颠颐，拂经，于丘颐，征凶。",
                    "六三：拂颐，贞凶，十年勿用，无攸利。",
                    "六四：颠颐，吉，虎视眈眈，其欲逐逐，无咎。",
                    "六五：拂经，居贞吉，不可涉大川。",
                    "上九：由颐，厉吉，利涉大川。"
                ]
            },
            {
                number: 28,
                name: "大过卦",
                text: "栋桡，利有攸往，亨。",
                interpretation: "大过为泽风大过，象征大过、过度。此卦表示事物过度，需要调整。在事业上，象征着过度劳累，需要休息；在人际关系上，象征着过度干预；在感情上，象征着过度投入。",
                yao: [
                    "初六：藉用白茅，无咎。",
                    "九二：枯杨生稊，老夫得其女妻，无不利。",
                    "九三：栋桡，凶。",
                    "九四：栋隆，吉。有它吝。",
                    "九五：枯杨生华，老妇得其士夫，无咎无誉。",
                    "上六：过涉灭顶，凶，无咎。"
                ]
            },
            {
                number: 29,
                name: "坎卦",
                text: "习坎，有孚，维心亨，行有尚。",
                interpretation: "坎为坎为水，象征险陷、困难。此卦表示重重险陷，需要坚定信念。在事业上，象征着困难重重，需要克服；在人际关系上，象征着陷入困境；在感情上，象征着感情危机。",
                yao: [
                    "初六：习坎，入于坎窞，凶。",
                    "九二：坎有险，求小得。",
                    "六三：来之坎坎，险且枕，入于坎窞，勿用。",
                    "六四：樽酒簋贰，用缶，纳约自牖，终无咎。",
                    "九五：坎不盈，祗既平，无咎。",
                    "上六：系用徽纆，置于丛棘，三岁不得，凶。"
                ]
            },
            {
                number: 30,
                name: "离卦",
                text: "利贞，亨，畜牝牛吉。",
                interpretation: "离为离为火，象征光明、依附。此卦表示光明磊落，依附正道。在事业上，象征着光明正大，事业有成；在人际关系上，象征着光明磊落；在感情上，象征着光明正大的爱情。",
                yao: [
                    "初九：履错然，敬之无咎。",
                    "六二：黄离，元吉。",
                    "九三：日昃之离，不鼓缶而歌，则大耋之嗟，凶。",
                    "九四：突如其来如，焚如，死如，弃如。",
                    "六五：出涕沱若，戚嗟若，吉。",
                    "上九：王用出征，有嘉折首，获匪其丑，无咎。"
                ]
            },
            {
                number: 31,
                name: "咸卦",
                text: "亨，利贞，取女吉。",
                interpretation: "咸为泽山咸，象征感应、和谐。此卦表示阴阳感应，和谐相处。在事业上，象征着上下和谐，齐心协力；在人际关系上，象征着相互感应；在感情上，象征着两情相悦。",
                yao: [
                    "初六：咸其拇。",
                    "六二：咸其腓，凶，居吉。",
                    "九三：咸其股，执其随，往吝。",
                    "九四：贞吉，悔亡，憧憧往来，朋从尔思。",
                    "九五：咸其脢，无悔。",
                    "上六：咸其辅颊舌。"
                ]
            },
            {
                number: 32,
                name: "恒卦",
                text: "亨，无咎，利贞，利有攸往。",
                interpretation: "恒为雷风恒，象征持久、永恒。此卦表示持久不变，永恒发展。在事业上，象征着持之以恒，事业有成；在人际关系上，象征着持久友谊；在感情上，象征着天长地久。",
                yao: [
                    "初六：浚恒，贞凶，无攸利。",
                    "九二：悔亡。",
                    "九三：不恒其德，或承之羞，贞吝。",
                    "九四：田无禽。",
                    "六五：恒其德，贞，妇人吉，夫子凶。",
                    "上六：振恒，凶。"
                ]
            },
            {
                number: 33,
                name: "遁卦",
                text: "亨，小利贞。",
                interpretation: "遁为天山遁，象征退避、隐遁。此卦表示退避隐遁，以柔克刚。在事业上，象征着适时退避，保存实力；在人际关系上，象征着远离小人；在感情上，象征着暂时分离。",
                yao: [
                    "初六：遁尾，厉，勿用有攸往。",
                    "六二：执之用黄牛之革，莫之胜说。",
                    "九三：系遁，有疾厉，畜臣妾吉。",
                    "九四：好遁，君子吉，小人否。",
                    "九五：嘉遁，贞吉。",
                    "上九：肥遁，无不利。"
                ]
            },
            {
                number: 34,
                name: "大壮卦",
                text: "利贞。",
                interpretation: "大壮为雷天大壮，象征壮大、强盛。此卦表示阳气大壮，万物兴盛。在事业上，象征着事业壮大，实力强盛；在人际关系上，象征着威望提高；在感情上，象征着感情深厚。",
                yao: [
                    "初九：壮于趾，征凶，有孚。",
                    "九二：贞吉。",
                    "九三：小人用壮，君子用罔，贞厉。羝羊触藩，羸其角。",
                    "九四：贞吉，悔亡，藩决不羸，壮于大舆之輹。",
                    "六五：丧羊于易，无悔。",
                    "上六：羝羊触藩，不能退，不能遂，无攸利，艰则吉。"
                ]
            },
            {
                number: 35,
                name: "晋卦",
                text: "康侯用锡马蕃庶，昼日三接。",
                interpretation: "晋为火地晋，象征晋升、前进。此卦表示光明前进，晋升发展。在事业上，象征着晋升发达，前途光明；在人际关系上，象征着受人赏识；在感情上，象征着感情升温。",
                yao: [
                    "初六：晋如摧如，贞吉。罔孚，裕无咎。",
                    "六二：晋如愁如，贞吉。受兹介福，于其王母。",
                    "六三：众允，悔亡。",
                    "九四：晋如鼫鼠，贞厉。",
                    "六五：悔亡，失得勿恤，往吉无不利。",
                    "上九：晋其角，维用伐邑，厉吉无咎，贞吝。"
                ]
            },
            {
                number: 36,
                name: "明夷卦",
                text: "利艰贞。",
                interpretation: "明夷为地火明夷，象征光明损伤、隐晦。此卦表示光明被伤，需要隐忍。在事业上，象征着暂时困难，需要隐忍；在人际关系上，象征着韬光养晦；在感情上，象征着暂时不顺。",
                yao: [
                    "初九：明夷于飞，垂其翼。君子于行，三日不食。有攸往，主人有言。",
                    "六二：明夷，夷于左股，用拯马壮，吉。",
                    "九三：明夷于南狩，得其大首，不可疾贞。",
                    "六四：入于左腹，获明夷之心，于出门庭。",
                    "六五：箕子之明夷，利贞。",
                    "上六：不明晦，初登于天，后入于地。"
                ]
            },
            {
                number: 37,
                name: "家人卦",
                text: "利女贞。",
                interpretation: "家人为风火家人，象征家庭、家人。此卦表示家庭和谐，家人团结。在事业上，象征着家庭支持，事业有成；在人际关系上，象征着家庭和谐；在感情上，象征着家庭幸福。",
                yao: [
                    "初九：闲有家，悔亡。",
                    "六二：无攸遂，在中馈，贞吉。",
                    "九三：家人嗃嗃，悔厉吉；妇子嘻嘻，终吝。",
                    "六四：富家，大吉。",
                    "九五：王假有家，勿恤吉。",
                    "上九：有孚威如，终吉。"
                ]
            },
            {
                number: 38,
                name: "睽卦",
                text: "小事吉。",
                interpretation: "睽为火泽睽，象征乖离、背离。此卦表示事物乖离，需要求同存异。在事业上，象征着意见分歧，需要沟通；在人际关系上，象征着观点不同；在感情上，象征着暂时分歧。",
                yao: [
                    "初九：悔亡，丧马勿逐，自复；见恶人无咎。",
                    "九二：遇主于巷，无咎。",
                    "六三：见舆曳，其牛掣，其人天且劓，无初有终。",
                    "九四：睽孤，遇元夫，交孚，厉无咎。",
                    "六五：悔亡，厥宗噬肤，往何咎？",
                    "上九：睽孤，见豕负涂，载鬼一车，先张之弧，后说之弧，匪寇婚媾，往遇雨则吉。"
                ]
            },
            {
                number: 39,
                name: "蹇卦",
                text: "利西南，不利东北；利见大人，贞吉。",
                interpretation: "蹇为水山蹇，象征艰难、险阻。此卦表示困难重重，需要帮助。在事业上，象征着遇到困难，需要贵人相助；在人际关系上，象征着需要朋友帮助；在感情上，象征着遇到阻碍。",
                yao: [
                    "初六：往蹇，来誉。",
                    "六二：王臣蹇蹇，匪躬之故。",
                    "九三：往蹇，来反。",
                    "六四：往蹇，来连。",
                    "九五：大蹇朋来。",
                    "上六：往蹇，来硕，吉；利见大人。"
                ]
            },
            {
                number: 40,
                name: "解卦",
                text: "利西南；无所往，其来复吉；有攸往，夙吉。",
                interpretation: "解为雷水解，象征解除、缓解。此卦表示困难解除，危机缓解。在事业上，象征着困难解决，事业顺利；在人际关系上，象征着矛盾化解；在感情上，象征着误会消除。",
                yao: [
                    "初六：无咎。",
                    "九二：田获三狐，得黄矢，贞吉。",
                    "六三：负且乘，致寇至，贞吝。",
                    "九四：解而拇，朋至斯孚。",
                    "六五：君子维有解，吉；有孚于小人。",
                    "上六：公用射隼于高墉之上，获之，无不利。"
                ]
            },
            {
                number: 41,
                name: "损卦",
                text: "有孚，元吉，无咎，可贞，利有攸往。曷之用？二簋可用享。",
                interpretation: "损为山泽损，象征减损、损失。此卦表示损己利人，吃亏是福。在事业上，象征着适当减损，终获利益；在人际关系上，象征着乐于助人；在感情上，象征着无私奉献。",
                yao: [
                    "初九：已事遄往，无咎，酌损之。",
                    "九二：利贞，征凶，弗损益之。",
                    "六三：三人行则损一人，一人行则得其友。",
                    "六四：损其疾，使遄有喜，无咎。",
                    "六五：或益之十朋之龟，弗克违，元吉。",
                    "上九：弗损益之，无咎，贞吉，利有攸往，得臣无家。"
                ]
            },
            {
                number: 42,
                name: "益卦",
                text: "利有攸往，利涉大川。",
                interpretation: "益为风雷益，象征增益、利益。此卦表示增益他人，自己受益。在事业上，象征着互利共赢，事业发展；在人际关系上，象征着互相帮助；在感情上，象征着相互增益。",
                yao: [
                    "初九：利用为大作，元吉，无咎。",
                    "六二：或益之十朋之龟，弗克违，永贞吉。王用享于帝，吉。",
                    "六三：益之用凶事，无咎。有孚中行，告公用圭。",
                    "六四：中行，告公从，利用为依迁国。",
                    "九五：有孚惠心，勿问元吉。有孚惠我德。",
                    "上九：莫益之，或击之，立心勿恒，凶。"
                ]
            },
            {
                number: 43,
                name: "夬卦",
                text: "扬于王庭，孚号，有厉，告自邑，不利即戎，利有攸往。",
                interpretation: "夬为泽天夬，象征决断、决裂。此卦表示刚健决断，排除小人。在事业上，象征着果断决策，排除障碍；在人际关系上，象征着远离小人；在感情上，象征着果断处理问题。",
                yao: [
                    "初九：壮于前趾，往不胜为吝。",
                    "九二：惕号，莫夜有戎，勿恤。",
                    "九三：壮于頄，有凶。君子夬夬独行，遇雨若濡，有愠，无咎。",
                    "九四：臀无肤，其行次且。牵羊悔亡，闻言不信。",
                    "九五：苋陆夬夬，中行无咎。",
                    "上六：无号，终有凶。"
                ]
            },
            {
                number: 44,
                name: "姤卦",
                text: "女壮，勿用取女。",
                interpretation: "姤为天风姤，象征邂逅、相遇。此卦表示阴阳相遇，事物开始。在事业上，象征着新的机遇，新的开始；在人际关系上，象征着新的相遇；在感情上，象征着新的缘分。",
                yao: [
                    "初六：系于金柅，贞吉，有攸往，见凶，羸豕孚蹢躅。",
                    "九二：包有鱼，无咎，不利宾。",
                    "九三：臀无肤，其行次且，厉，无大咎。",
                    "九四：包无鱼，起凶。",
                    "九五：以杞包瓜，含章，有陨自天。",
                    "上九：姤其角，吝，无咎。"
                ]
            },
            {
                number: 45,
                name: "萃卦",
                text: "亨。王假有庙，利见大人，亨，利贞。用大牲吉，利有攸往。",
                interpretation: "萃为泽地萃，象征聚集、荟萃。此卦表示万物聚集，人才荟萃。在事业上，象征着人才聚集，事业兴旺；在人际关系上，象征着朋友相聚；在感情上，象征着感情深厚。",
                yao: [
                    "初六：有孚不终，乃乱乃萃，若号一握为笑，勿恤，往无咎。",
                    "六二：引吉，无咎，孚乃利用禴。",
                    "六三：萃如，嗟如，无攸利，往无咎，小吝。",
                    "九四：大吉，无咎。",
                    "九五：萃有位，无咎。匪孚，元永贞，悔亡。",
                    "上六：赍咨涕洟，无咎。"
                ]
            },
            {
                number: 46,
                name: "升卦",
                text: "元亨，用见大人，勿恤，南征吉。",
                interpretation: "升为地风升，象征上升、晋升。此卦表示顺势上升，不断发展。在事业上，象征着事业上升，步步高升；在人际关系上，象征着地位提高；在感情上，象征着感情升温。",
                yao: [
                    "初六：允升，大吉。",
                    "九二：孚乃利用禴，无咎。",
                    "九三：升虚邑。",
                    "六四：王用亨于岐山，吉无咎。",
                    "六五：贞吉，升阶。",
                    "上六：冥升，利于不息之贞。"
                ]
            },
            {
                number: 47,
                name: "困卦",
                text: "亨，贞，大人吉，无咎，有言不信。",
                interpretation: "困为泽水困，象征困境、困难。此卦表示陷入困境，需要坚持。在事业上，象征着遇到困难，需要坚持；在人际关系上，象征着陷入困境；在感情上，象征着感情危机。",
                yao: [
                    "初六：臀困于株木，入于幽谷，三岁不觌。",
                    "九二：困于酒食，朱绂方来，利用享祀，征凶，无咎。",
                    "六三：困于石，据于蒺藜，入于其宫，不见其妻，凶。",
                    "九四：来徐徐，困于金车，吝，有终。",
                    "九五：劓刖，困于赤绂，乃徐有说，利用祭祀。",
                    "上六：困于葛藟，于臲卼，曰动悔有悔，征吉。"
                ]
            },
            {
                number: 48,
                name: "井卦",
                text: "改邑不改井，无丧无得，往来井井。汔至，亦未繘井，羸其瓶，凶。",
                interpretation: "井为水风井，象征水井、滋养。此卦表示水井滋养，生生不息。在事业上，象征着滋养万物，事业长久；在人际关系上，象征着乐于助人；在感情上，象征着感情滋润。",
                yao: [
                    "初六：井泥不食，旧井无禽。",
                    "九二：井谷射鲋，瓮敝漏。",
                    "九三：井渫不食，为我心恻，可用汲，王明，并受其福。",
                    "六四：井甃，无咎。",
                    "九五：井冽，寒泉食。",
                    "上六：井收勿幕，有孚元吉。"
                ]
            },
            {
                number: 49,
                name: "革卦",
                text: "已日乃孚，元亨利贞，悔亡。",
                interpretation: "革为泽火革，象征变革、改革。此卦表示变革创新，破旧立新。在事业上，象征着改革创新，事业发展；在人际关系上，象征着改变旧貌；在感情上，象征着关系更新。",
                yao: [
                    "初九：巩用黄牛之革。",
                    "六二：巳日乃革之，征吉，无咎。",
                    "九三：征凶，贞厉，革言三就，有孚。",
                    "九四：悔亡，有孚改命，吉。",
                    "九五：大人虎变，未占有孚。",
                    "上六：君子豹变，小人革面，征凶，居贞吉。"
                ]
            },
            {
                number: 50,
                name: "鼎卦",
                text: "元吉，亨。",
                interpretation: "鼎为火风鼎，象征鼎器、权力。此卦表示权力象征，稳重发展。在事业上，象征着位高权重，事业稳定；在人际关系上，象征着地位尊贵；在感情上，象征着感情稳定。",
                yao: [
                    "初六：鼎颠趾，利出否，得妾以其子，无咎。",
                    "九二：鼎有实，我仇有疾，不我能即，吉。",
                    "九三：鼎耳革，其行塞，雉膏不食，方雨亏悔，终吉。",
                    "九四：鼎折足，覆公餗，其形渥，凶。",
                    "六五：鼎黄耳金铉，利贞。",
                    "上九：鼎玉铉，大吉，无不利。"
                ]
            },
            {
                number: 51,
                name: "震卦",
                text: "亨。震来虩虩，笑言哑哑。震惊百里，不丧匕鬯。",
                interpretation: "震为震为雷，象征震动、警示。此卦表示雷声震动，警示万物。在事业上，象征着受到震动，有所警示；在人际关系上，象征着震惊之事；在感情上，象征着感情波动。",
                yao: [
                    "初九：震来虩虩，后笑言哑哑，吉。",
                    "六二：震来厉，亿丧贝，跻于九陵，勿逐，七日得。",
                    "六三：震苏苏，震行无眚。",
                    "九四：震遂泥。",
                    "六五：震往来厉，亿无丧，有事。",
                    "上六：震索索，视矍矍，征凶。震不于其躬，于其邻，无咎。婚媾有言。"
                ]
            },
            {
                number: 52,
                name: "艮卦",
                text: "艮其背，不获其身，行其庭，不见其人，无咎。",
                interpretation: "艮为艮为山，象征停止、静止。此卦表示适时停止，静观其变。在事业上，象征着适时停止，等待时机；在人际关系上，象征着保持距离；在感情上，象征着冷静思考。",
                yao: [
                    "初六：艮其趾，无咎，利永贞。",
                    "六二：艮其腓，不拯其随，其心不快。",
                    "九三：艮其限，列其夤，厉薰心。",
                    "六四：艮其身，无咎。",
                    "六五：艮其辅，言有序，悔亡。",
                    "上九：敦艮，吉。"
                ]
            },
            {
                number: 53,
                name: "渐卦",
                text: "女归吉，利贞。",
                interpretation: "渐为风山渐，象征渐进、逐步。此卦表示循序渐进，稳步发展。在事业上，象征着循序渐进，事业有成；在人际关系上，象征着逐步发展；在感情上，象征着感情渐进。",
                yao: [
                    "初六：鸿渐于干，小子厉，有言，无咎。",
                    "六二：鸿渐于磐，饮食衎衎，吉。",
                    "九三：鸿渐于陆，夫征不复，妇孕不育，凶；利御寇。",
                    "六四：鸿渐于木，或得其桷，无咎。",
                    "九五：鸿渐于陵，妇三岁不孕，终莫之胜，吉。",
                    "上九：鸿渐于逵，其羽可用为仪，吉。"
                ]
            },
            {
                number: 54,
                name: "归妹卦",
                text: "征凶，无攸利。",
                interpretation: "归妹为雷泽归妹，象征婚姻、归嫁。此卦表示婚姻之事，需要谨慎。在事业上，象征着合作之事，需要谨慎；在人际关系上，象征着婚姻关系；在感情上，象征着婚姻大事。",
                yao: [
                    "初九：归妹以娣，跛能履，征吉。",
                    "九二：眇能视，利幽人之贞。",
                    "六三：归妹以须，反归以娣。",
                    "九四：归妹愆期，迟归有时。",
                    "六五：帝乙归妹，其君之袂，不如其娣之袂良；月几望，吉。",
                    "上六：女承筐无实，士刲羊无血，无攸利。"
                ]
            },
            {
                number: 55,
                name: "丰卦",
                text: "亨，王假之，勿忧，宜日中。",
                interpretation: "丰为雷火丰，象征丰盛、丰满。此卦表示万物丰盛，事业兴隆。在事业上，象征着事业丰盛，财源广进；在人际关系上，象征着人脉丰富；在感情上，象征着感情丰富。",
                yao: [
                    "初九：遇其配主，虽旬无咎，往有尚。",
                    "六二：丰其蔀，日中见斗，往得疑疾，有孚发若，吉。",
                    "九三：丰其沛，日中见沫，折其右肱，无咎。",
                    "九四：丰其蔀，日中见斗，遇其夷主，吉。",
                    "六五：来章，有庆誉，吉。",
                    "上六：丰其屋，蔀其家，窥其户，阒其无人，三岁不觌，凶。"
                ]
            },
            {
                number: 56,
                name: "旅卦",
                text: "小亨，旅贞吉。",
                interpretation: "旅为火山旅，象征旅行、寄居。此卦表示旅行在外，寄居他乡。在事业上，象征着外出发展，事业有成；在人际关系上，象征着客居他乡；在感情上，象征着异地恋。",
                yao: [
                    "初六：旅琐琐，斯其所取灾。",
                    "六二：旅即次，怀其资，得童仆贞。",
                    "九三：旅焚其次，丧其童仆，贞厉。",
                    "九四：旅于处，得其资斧，我心不快。",
                    "六五：射雉一矢亡，终以誉命。",
                    "上九：鸟焚其巢，旅人先笑后号啕，丧牛于易，凶。"
                ]
            },
            {
                number: 57,
                name: "巽卦",
                text: "小亨，利有攸往，利见大人。",
                interpretation: "巽为巽为风，象征柔顺、服从。此卦表示柔顺服从，顺势而为。在事业上，象征着顺势而为，事业顺利；在人际关系上，象征着柔顺相处；在感情上，象征着温柔体贴。",
                yao: [
                    "初六：进退，利武人之贞。",
                    "九二：巽在床下，用史巫纷若，吉无咎。",
                    "九三：频巽，吝。",
                    "六四：悔亡，田获三品。",
                    "九五：贞吉，悔亡，无不利，无初有终，先庚三日，后庚三日，吉。",
                    "上九：巽在床下，丧其资斧，贞凶。"
                ]
            },
            {
                number: 58,
                name: "兑卦",
                text: "亨，利贞。",
                interpretation: "兑为兑为泽，象征喜悦、愉悦。此卦表示喜悦欢乐，和谐相处。在事业上，象征着事业顺利，心情愉悦；在人际关系上，象征着和谐相处；在感情上，象征着感情愉悦。",
                yao: [
                    "初九：和兑，吉。",
                    "九二：孚兑，吉，悔亡。",
                    "六三：来兑，凶。",
                    "九四：商兑未宁，介疾有喜。",
                    "九五：孚于剥，有厉。",
                    "上六：引兑。"
                ]
            },
            {
                number: 59,
                name: "涣卦",
                text: "亨。王假有庙，利涉大川，利贞。",
                interpretation: "涣为风水涣，象征涣散、离散。此卦表示涣散离散，需要凝聚。在事业上，象征着人心涣散，需要凝聚；在人际关系上，象征着关系疏远；在感情上，象征着感情疏远。",
                yao: [
                    "初六：用拯马壮，吉。",
                    "九二：涣奔其机，悔亡。",
                    "六三：涣其躬，无悔。",
                    "六四：涣其群，元吉。涣有丘，匪夷所思。",
                    "九五：涣汗其大号，涣王居，无咎。",
                    "上九：涣其血，去逖出，无咎。"
                ]
            },
            {
                number: 60,
                name: "节卦",
                text: "亨。苦节不可贞。",
                interpretation: "节为水泽节，象征节制、节约。此卦表示节制适度，适可而止。在事业上，象征着节制适度，事业顺利；在人际关系上，象征着适度交往；在感情上，象征着适度投入。",
                yao: [
                    "初九：不出户庭，无咎。",
                    "九二：不出门庭，凶。",
                    "六三：不节若，则嗟若，无咎。",
                    "六四：安节，亨。",
                    "九五：甘节，吉，往有尚。",
                    "上六：苦节，贞凶，悔亡。"
                ]
            },
            {
                number: 61,
                name: "中孚卦",
                text: "豚鱼吉，利涉大川，利贞。",
                interpretation: "中孚为风泽中孚，象征诚信、忠信。此卦表示诚信忠信，感化万物。在事业上，象征着诚信经营，事业有成；在人际关系上，象征着诚实守信；在感情上，象征着忠诚相待。",
                yao: [
                    "初九：虞吉，有他不燕。",
                    "九二：鸣鹤在阴，其子和之，我有好爵，吾与尔靡之。",
                    "六三：得敌，或鼓或罢，或泣或歌。",
                    "六四：月几望，马匹亡，无咎。",
                    "九五：有孚挛如，无咎。",
                    "上九：翰音登于天，贞凶。"
                ]
            },
            {
                number: 62,
                name: "小过卦",
                text: "亨，利贞，可小事，不可大事。飞鸟遗之音，不宜上宜下，大吉。",
                interpretation: "小过为雷山小过，象征小过、过错。此卦表示小的过错，及时纠正。在事业上，象征着小的过错，及时改正；在人际关系上，象征着小的矛盾；在感情上，象征着小的误会。",
                yao: [
                    "初六：飞鸟以凶。",
                    "六二：过其祖，遇其妣；不及其君，遇其臣，无咎。",
                    "九三：弗过防之，从或戕之，凶。",
                    "九四：无咎，弗过遇之，往厉必戒，勿用永贞。",
                    "六五：密云不雨，自我西郊，公弋取彼在穴。",
                    "上六：弗遇过之，飞鸟离之，凶，是谓灾眚。"
                ]
            },
            {
                number: 63,
                name: "既济卦",
                text: "亨，小利贞，初吉终乱。",
                interpretation: "既济为水火既济，象征成功、完成。此卦表示事情成功，需要谨慎。在事业上，象征着事业成功，需要谨慎；在人际关系上，象征着事情完成；在感情上，象征着感情成功。",
                yao: [
                    "初九：曳其轮，濡其尾，无咎。",
                    "六二：妇丧其茀，勿逐，七日得。",
                    "九三：高宗伐鬼方，三年克之，小人勿用。",
                    "六四：繻有衣袽，终日戒。",
                    "九五：东邻杀牛，不如西邻之禴祭，实受其福。",
                    "上六：濡其首，厉。"
                ]
            },
            {
                number: 64,
                name: "未济卦",
                text: "亨，小狐汔济，濡其尾，无攸利。",
                interpretation: "未济为火水未济，象征未完成、未成功。此卦表示事情未完成，需要努力。在事业上，象征着事业未竟，需要努力；在人际关系上，象征着事情未完成；在感情上，象征着感情未成熟。",
                yao: [
                    "初六：濡其尾，吝。",
                    "九二：曳其轮，贞吉。",
                    "六三：未济，征凶，利涉大川。",
                    "九四：贞吉，悔亡，震用伐鬼方，三年有赏于大国。",
                    "六五：贞吉，无悔，君子之光，有孚吉。",
                    "上九：有孚于饮酒，无咎，濡其首，有孚失是。"
                ]
            }
        ];
        
        // 八卦信息
        const trigrams = [
            { name: "乾", lines: [1, 1, 1] },
            { name: "兑", lines: [0, 1, 1] },
            { name: "离", lines: [1, 0, 1] },
            { name: "震", lines: [0, 0, 1] },
            { name: "巽", lines: [1, 1, 0] },
            { name: "坎", lines: [0, 1, 0] },
            { name: "艮", lines: [1, 0, 0] },
            { name: "坤", lines: [0, 0, 0] }
        ];
        
        // 历史记录
        let divinationHistory = JSON.parse(localStorage.getItem('divinationHistory')) || [];
        
        // 方法选择 - 使用事件委托
        document.querySelector('.method-selector').addEventListener('click', function(e) {
            const btn = e.target.closest('.method-btn');
            if (btn && btn.dataset.method) {
                document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
        });
        
        // 开始起卦
        document.getElementById('startDivination').addEventListener('click', function() {
            const method = document.querySelector('.method-btn.active').dataset.method;
            let hexagram;
            
            if (method === 'coin') {
                hexagram = generateCoinHexagram();
            } else {
                hexagram = generateRandomHexagram();
            }
            
            displayHexagram(hexagram);
            showResult(hexagram);
            saveToHistory(hexagram);
        });
        
        // 铜钱起卦
        function generateCoinHexagram() {
            const hexagram = [];
            for (let i = 0; i < 6; i++) {
                const toss = Math.floor(Math.random() * 4); // 0-3
                if (toss === 0) {
                    hexagram.push({ value: 0, isOld: true }); // 老阴
                } else if (toss === 3) {
                    hexagram.push({ value: 1, isOld: true }); // 老阳
                } else if (toss === 1) {
                    hexagram.push({ value: 0, isOld: false }); // 少阴
                } else {
                    hexagram.push({ value: 1, isOld: false }); // 少阳
                }
            }
            return hexagram;
        }
        
        // 随机起卦
        function generateRandomHexagram() {
            const hexagram = [];
            for (let i = 0; i < 6; i++) {
                const value = Math.floor(Math.random() * 2);
                const isOld = Math.random() > 0.7; // 30%概率变爻
                hexagram.push({ value, isOld });
            }
            return hexagram;
        }
        
        // 显示卦象
        function displayHexagram(hexagram) {
            const display = document.getElementById('hexagramDisplay');
            const fragment = document.createDocumentFragment();
            
            // 上卦（第4-6爻）
            const upperLines = [hexagram[5].value, hexagram[4].value, hexagram[3].value];
            const upperTrigram = document.createElement('div');
            upperTrigram.className = 'trigram';
            upperTrigram.dataset.name = getTrigramName(upperLines);
            upperTrigram.dataset.type = '上';
            for (let i = 5; i >= 3; i--) {
                const yao = document.createElement('div');
                yao.className = `yao ${hexagram[i].value === 1 ? (hexagram[i].isOld ? 'old-yang' : 'young-yang') : (hexagram[i].isOld ? 'old-yin' : 'young-yin')}`;
                upperTrigram.appendChild(yao);
            }
            fragment.appendChild(upperTrigram);
            
            // 下卦（第1-3爻）
            const lowerLines = [hexagram[2].value, hexagram[1].value, hexagram[0].value];
            const lowerTrigram = document.createElement('div');
            lowerTrigram.className = 'trigram';
            lowerTrigram.dataset.name = getTrigramName(lowerLines);
            lowerTrigram.dataset.type = '下';
            for (let i = 2; i >= 0; i--) {
                const yao = document.createElement('div');
                yao.className = `yao ${hexagram[i].value === 1 ? (hexagram[i].isOld ? 'old-yang' : 'young-yang') : (hexagram[i].isOld ? 'old-yin' : 'young-yin')}`;
                lowerTrigram.appendChild(yao);
            }
            fragment.appendChild(lowerTrigram);
            
            display.innerHTML = '';
            display.appendChild(fragment);
        }
        
        // 获取八卦名称
        function getTrigramName(lines) {
            const trigram = trigrams.find(t => JSON.stringify(t.lines) === JSON.stringify(lines));
            return trigram ? trigram.name : "未知";
        }
        
        // 计算卦数（根据传统周易卦序）
        function calculateHexagramNumber(hexagram) {
            // 计算上卦（第4-6爻）
            const upperLines = [hexagram[5].value, hexagram[4].value, hexagram[3].value];
            const upperTrigramName = getTrigramName(upperLines);
            
            // 计算下卦（第1-3爻）
            const lowerLines = [hexagram[2].value, hexagram[1].value, hexagram[0].value];
            const lowerTrigramName = getTrigramName(lowerLines);
            
            // 文王卦序映射表：[下卦, 上卦] => 卦号
            const hexagramMap = {
                // 乾宫
                '乾乾': 1,   // 乾卦
                '乾兑': 10,  // 履卦
                '乾离': 14,  // 大有卦
                '乾震': 25,  // 无妄卦
                '乾巽': 9,   // 小畜卦
                '乾坎': 5,   // 需卦
                '乾艮': 33,  // 遁卦
                '乾坤': 12,  // 否卦
                
                // 兑宫
                '兑乾': 43,  // 夬卦
                '兑兑': 58,  // 兑卦
                '兑离': 38,  // 睽卦
                '兑震': 17,  // 随卦
                '兑巽': 41,  // 损卦
                '兑坎': 60,  // 节卦
                '兑艮': 31,  // 咸卦
                '兑坤': 19,  // 临卦
                
                // 离宫
                '离乾': 13,  // 同人卦
                '离兑': 49,  // 革卦
                '离离': 30,  // 离卦
                '离震': 21,  // 噬嗑卦
                '离巽': 37,  // 家人卦
                '离坎': 63,  // 既济卦
                '离艮': 22,  // 贲卦
                '离坤': 36,  // 明夷卦
                
                // 震宫
                '震乾': 26,  // 大畜卦
                '震兑': 54,  // 归妹卦
                '震离': 55,  // 丰卦
                '震震': 51,  // 震卦
                '震巽': 42,  // 益卦
                '震坎': 3,   // 屯卦
                '震艮': 27,  // 颐卦
                '震坤': 24,  // 复卦
                
                // 巽宫
                '巽乾': 44,  // 姤卦
                '巽兑': 61,  // 中孚卦
                '巽离': 50,  // 鼎卦
                '巽震': 32,  // 恒卦
                '巽巽': 57,  // 巽卦
                '巽坎': 48,  // 井卦
                '巽艮': 53,  // 渐卦
                '巽坤': 20,  // 观卦
                
                // 坎宫
                '坎乾': 6,   // 讼卦
                '坎兑': 47,  // 困卦
                '坎离': 64,  // 未济卦
                '坎震': 40,  // 解卦
                '坎巽': 48,  // 井卦
                '坎坎': 29,  // 坎卦
                '坎艮': 39,  // 蹇卦
                '坎坤': 7,   // 师卦
                
                // 艮宫
                '艮乾': 34,  // 大壮卦
                '艮兑': 56,  // 旅卦
                '艮离': 23,  // 剥卦
                '艮震': 62,  // 小过卦
                '艮巽': 18,  // 蛊卦
                '艮坎': 4,   // 蒙卦
                '艮艮': 52,  // 艮卦
                '艮坤': 15,  // 谦卦
                
                // 坤宫
                '坤乾': 11,  // 泰卦
                '坤兑': 45,  // 萃卦
                '坤离': 35,  // 晋卦
                '坤震': 16,  // 豫卦
                '坤巽': 46,  // 升卦
                '坤坎': 8,   // 比卦
                '坤艮': 28,  // 大过卦
                '坤坤': 2    // 坤卦
            };
            
            // 查找对应的卦号
            const key = lowerTrigramName + upperTrigramName;
            return hexagramMap[key] || 1; // 默认返回乾卦
        }
        
        // 生成变卦
        function generateChangedHexagram(original) {
            const changed = [];
            for (let i = 0; i < 6; i++) {
                if (original[i].isOld) {
                    changed.push({ value: 1 - original[i].value, isOld: false });
                } else {
                    changed.push({ ...original[i] });
                }
            }
            return changed;
        }
        
        // 显示结果
        function showResult(hexagram) {
            const resultSection = document.getElementById('resultSection');
            const hexagramNumber = calculateHexagramNumber(hexagram);
            const hexagramData = hexagrams.find(h => h.number === hexagramNumber) || {
                name: "未知卦",
                text: "暂无卦辞",
                interpretation: "请参考其他卦象",
                yao: ["暂无爻辞", "暂无爻辞", "暂无爻辞", "暂无爻辞", "暂无爻辞", "暂无爻辞"]
            };
            
            // 直接更新文本内容
            document.getElementById('hexagramName').textContent = hexagramData.name;
            document.getElementById('hexagramNumber').textContent = `第${hexagramNumber}卦`;
            document.getElementById('hexagramText').textContent = hexagramData.text;
            document.getElementById('interpretationText').textContent = hexagramData.interpretation;
            
            // 显示爻辞 - 使用文档片段
            const yaoTexts = document.getElementById('yaoTexts');
            const fragment = document.createDocumentFragment();
            
            hexagram.forEach((yao, index) => {
                const yaoItem = document.createElement('div');
                yaoItem.className = `yao-item ${yao.isOld ? 'old' : ''}`;
                yaoItem.textContent = hexagramData.yao[index];
                fragment.appendChild(yaoItem);
            });
            
            yaoTexts.innerHTML = '';
            yaoTexts.appendChild(fragment);
            
            // 处理变卦
            const hasOldLines = hexagram.some(yao => yao.isOld);
            const changeNotice = document.getElementById('changeNotice');
            if (hasOldLines) {
                const changedHexagram = generateChangedHexagram(hexagram);
                const changedNumber = calculateHexagramNumber(changedHexagram);
                const changedData = hexagrams.find(h => h.number === changedNumber) || { name: "未知卦" };
                document.getElementById('changedHexagramName').textContent = changedData.name;
                changeNotice.style.display = 'block';
            } else {
                changeNotice.style.display = 'none';
            }
            
            resultSection.style.display = 'block';
        }
        
        // 防抖函数
        function debounce(func, wait) {
            let timeout;
            return function() {
                const context = this;
                const args = arguments;
                clearTimeout(timeout);
                timeout = setTimeout(() => func.apply(context, args), wait);
            };
        }
        
        // 保存到localStorage的防抖函数
        const saveToLocalStorage = debounce(function() {
            localStorage.setItem('divinationHistory', JSON.stringify(divinationHistory));
        }, 300);
        
        // 保存到历史记录
        function saveToHistory(hexagram) {
            const hexagramNumber = calculateHexagramNumber(hexagram);
            const hexagramData = hexagrams.find(h => h.number === hexagramNumber) || { name: "未知卦" };
            const hasOldLines = hexagram.some(yao => yao.isOld);
            let changedHexagramName = "无";
            
            if (hasOldLines) {
                const changedHexagram = generateChangedHexagram(hexagram);
                const changedNumber = calculateHexagramNumber(changedHexagram);
                const changedData = hexagrams.find(h => h.number === changedNumber) || { name: "未知卦" };
                changedHexagramName = changedData.name;
            }
            
            const historyItem = {
                id: Date.now(),
                date: new Date().toLocaleString(),
                hexagramName: hexagramData.name,
                hexagramNumber: hexagramNumber,
                changedHexagramName: changedHexagramName,
                hexagram: hexagram
            };
            
            divinationHistory.unshift(historyItem);
            if (divinationHistory.length > 10) {
                divinationHistory = divinationHistory.slice(0, 10);
            }
            
            saveToLocalStorage();
            updateHistoryDisplay();
        }
        
        // 更新历史记录显示
        function updateHistoryDisplay() {
            const historyList = document.getElementById('historyList');
            const fragment = document.createDocumentFragment();
            
            if (divinationHistory.length === 0) {
                const emptyMessage = document.createElement('p');
                emptyMessage.style.textAlign = 'center';
                emptyMessage.style.color = '#666';
                emptyMessage.textContent = '暂无历史记录';
                fragment.appendChild(emptyMessage);
            } else {
                divinationHistory.forEach((item, index) => {
                    const historyItem = document.createElement('div');
                    historyItem.className = 'history-item';
                    historyItem.dataset.index = index;
                    
                    const hexagramInfo = document.createElement('div');
                    hexagramInfo.className = 'hexagram-info';
                    hexagramInfo.textContent = `${item.hexagramName} (第${item.hexagramNumber}卦)`;
                    historyItem.appendChild(hexagramInfo);
                    
                    const dateInfo = document.createElement('div');
                    dateInfo.className = 'date';
                    dateInfo.textContent = `${item.date} | 变卦：${item.changedHexagramName}`;
                    historyItem.appendChild(dateInfo);
                    
                    fragment.appendChild(historyItem);
                });
            }
            
            historyList.innerHTML = '';
            historyList.appendChild(fragment);
        }
        
        // 历史记录点击事件 - 使用事件委托
        document.getElementById('historyList').addEventListener('click', function(e) {
            const historyItem = e.target.closest('.history-item');
            if (historyItem) {
                const index = parseInt(historyItem.dataset.index);
                if (!isNaN(index) && divinationHistory[index]) {
                    displayHexagram(divinationHistory[index].hexagram);
                    showResult(divinationHistory[index].hexagram);
                }
            }
        });
        
        // 清空历史记录
        document.getElementById('clearHistory').addEventListener('click', function() {
            if (confirm('确定要清空历史记录吗？')) {
                divinationHistory = [];
                localStorage.removeItem('divinationHistory');
                updateHistoryDisplay();
            }
        });
        
        // 初始化历史记录显示
        updateHistoryDisplay();
        
        // 帮助模态框功能
        const helpModal = document.getElementById('helpModal');
        const helpBtn = document.getElementById('helpBtn');
        const closeHelp = document.getElementById('closeHelp');
        
        helpBtn.addEventListener('click', function() {
            helpModal.style.display = 'block';
        });
        
        closeHelp.addEventListener('click', function() {
            helpModal.style.display = 'none';
        });
        
        window.addEventListener('click', function(event) {
            if (event.target === helpModal) {
                helpModal.style.display = 'none';
            }
        });
        });
    </script>
</body>
</html>
