/* ----------------------------------------------------
   GEOMETRY INTERACTIVE - APPLICATION LOGIC
   ---------------------------------------------------- */

// 1. DATA DEFINITIONS FOR WORKSHEET 1 (มุมแย้ง & มุมสมนัย)
const WORKSHEET_1 = [
    {
        id: 1,
        title: "โจทย์ข้อ 1: สี่เหลี่ยมด้านขนาน",
        description: "สี่เหลี่ยมด้านขนานมีด้านตรงข้ามขนานกันสองคู่ มีเส้นทแยงมุมลากผ่าน",
        hint: "ให้สังเกตสัญลักษณ์ลูกศรเดี่ยว (ขนานแนวนอน) และลูกศรคู่ (ขนานแนวเฉียง) จากนั้นใช้กฎของ 'มุมแย้ง' แยกหาค่าของมุมแต่ละชุด",
        answers: { angle1: 25, angle2: 35 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-ab", x1: 25, y1: 20, x2: 75, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-dc", x1: 95, y1: 70, x2: 45, y2: 70, class: "parallel", arrows: "single" },
                { id: "line-ad", x1: 25, y1: 20, x2: 45, y2: 70, class: "parallel", arrows: "double" },
                { id: "line-bc", x1: 75, y1: 20, x2: 95, y2: 70, class: "parallel", arrows: "double" },
                { id: "line-ac", x1: 25, y1: 20, x2: 95, y2: 70, class: "transversal" }
            ],
            arcs: [
                { id: "arc-25", vx: 25, vy: 20, startAngle: 0, endAngle: 35.5, radius: 15, class: "known" },
                { id: "arc-angle2", vx: 25, vy: 20, startAngle: 35.5, endAngle: 68.2, radius: 10, class: "unknown" },
                { id: "arc-35", vx: 95, vy: 70, startAngle: 180 + 35.5, endAngle: 180 + 68.2, radius: 10, class: "known" },
                { id: "arc-angle1", vx: 95, vy: 70, startAngle: 180, endAngle: 180 + 35.5, radius: 15, class: "unknown" }
            ],
            labels: [
                { text: "25°", x: 40, y: 24, class: "known-label" },
                { text: "2̂", x: 32, y: 34, class: "unknown-label", id: "lbl-angle2" },
                { text: "35°", x: 83, y: 53, class: "known-label" },
                { text: "1̂", x: 78, y: 66, class: "unknown-label", id: "lbl-angle1" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นขนานแนวนอนที่มีลูกศรเส้นเดียวกำกับอยู่คือ <strong>AB ∥ DC</strong> โดยมีเส้นทแยงมุม <strong>AC</strong> ทำหน้าที่เป็นเส้นตัด (Transversal)</div>",
                highlight: ["line-ab", "line-dc", "line-ac"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> จากทฤษฎีบท <strong>'มุมแย้งของเส้นขนานจะมีขนาดเท่ากัน'</strong> จะได้ว่ามุม 1̂ เป็นมุมแย้งกับมุมที่มีขนาด 25° ซึ่งอยู่คนละฝั่งของเส้นตัด AC</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-ab", "line-dc", "line-ac", "arc-25", "arc-angle1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 25°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> ต่อมาสังเกตคู่เส้นขนานแนวเฉียงที่มีลูกศรสองเส้นกำกับอยู่คือ <strong>AD ∥ BC</strong> โดยมีเส้นทแยงมุม <strong>AC</strong> เป็นเส้นตัดเช่นเดิม</div>",
                highlight: ["line-ad", "line-bc", "line-ac"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> โดยกฎมุมแย้งของเส้นขนานคู่แนวเฉียง จะได้ว่ามุม 2̂ ด้านบนเยื้องสลับฝั่งกับมุม 35° ด้านล่างพอดี</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-ad", "line-bc", "line-ac", "arc-35", "arc-angle2", "lbl-angle2"],
                math: "ดังนั้น มุม 2̂ = 35°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> เราได้คำตอบของมุมทั้งสองครบถ้วนแล้ว!</div>",
                highlight: ["arc-angle1", "arc-angle2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 25°, 2̂ = 35°"
            }
        ]
    },
    {
        id: 2,
        title: "โจทย์ข้อ 2: เส้นไขว้ผีเสื้อ",
        description: "เส้นตรงขนานแนวนอนสองเส้น มีเส้นเฉียงตัดสองเส้นลากตัดกันตรงกลางสร้างรูปคล้ายผีเสื้อ",
        hint: "พิจารณาเส้นตัดทีละเส้น เส้นแรกจากบนซ้ายไปล่างขวาเพื่อหามุม 1̂ และเส้นที่สองจากล่างซ้ายไปบนขวาเพื่อหามุม 2̂ โดยใช้กฎมุมแย้ง",
        answers: { angle1: 20, angle2: 25 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-top", x1: 15, y1: 25, x2: 105, y2: 25, class: "parallel", arrows: "single" },
                { id: "line-bottom", x1: 105, y1: 65, x2: 15, y2: 65, class: "parallel", arrows: "single" },
                { id: "line-trans1", x1: 20, y1: 25, x2: 100, y2: 65, class: "transversal" },
                { id: "line-trans2", x1: 30, y1: 65, x2: 95, y2: 25, class: "transversal" }
            ],
            arcs: [
                { id: "arc-20", vx: 20, vy: 25, startAngle: 0, endAngle: 26.5, radius: 15, class: "known" },
                { id: "arc-angle2", vx: 95, vy: 25, startAngle: 148.4, endAngle: 180, radius: 12, class: "unknown" },
                { id: "arc-25", vx: 30, vy: 65, startAngle: 328.4, endAngle: 360, radius: 12, class: "known" },
                { id: "arc-angle1", vx: 100, vy: 65, startAngle: 180, endAngle: 206.5, radius: 15, class: "unknown" }
            ],
            labels: [
                { text: "20°", x: 35, y: 29, class: "known-label" },
                { text: "2̂", x: 81, y: 29, class: "unknown-label", id: "lbl-angle2" },
                { text: "25°", x: 46, y: 61, class: "known-label" },
                { text: "1̂", x: 84, y: 61, class: "unknown-label", id: "lbl-angle1" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นขนานแนวนอน (บนและล่าง) ซึ่งขนานกันตามเครื่องหมายลูกศร โดยมีเส้นตัดเฉียงข้ามกันสองเส้น</div>",
                highlight: ["line-top", "line-bottom"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาเส้นตัดเส้นแรกที่ลากจากด้านบนซ้ายลงไปยังด้านล่างขวา จะเห็นว่ามุม 20° และมุม 1̂ เป็นมุมแย้งภายในที่สลับฝั่งกัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-trans1", "arc-20", "arc-angle1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 20°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณาเส้นตัดเส้นที่สองที่ลากจากด้านล่างซ้ายขึ้นไปยังด้านบนขวา จะพบในทำนองเดียวกันว่า มุม 25° และมุม 2̂ เป็นมุมแย้งภายในคู่ขนาน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-trans2", "arc-25", "arc-angle2", "lbl-angle2"],
                math: "ดังนั้น มุม 2̂ = 25°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปผลคำตอบของมุมทั้งสองที่ได้</div>",
                highlight: ["arc-angle1", "arc-angle2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 20°, 2̂ = 25°"
            }
        ]
    },
    {
        id: 3,
        title: "โจทย์ข้อ 3: เส้นขนานสามชั้น",
        description: "เส้นตรงขนานกันสามชั้นในแนวนอน โดยมีเส้นตรงเฉียงหนึ่งเส้นตัดผ่านชั้นทั้งหมด",
        hint: "ใช้ความรู้เรื่องมุมบนเส้นตรงรวมกันได้ 180° เพื่อหา 3̂, ใช้มุมตรงข้ามหา 1̂, และใช้คุณสมบัติมุมสมนัยหาค่า 2̂",
        answers: { angle1: 130, angle2: 130, angle3: 130 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-top", x1: 20, y1: 20, x2: 100, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-mid", x1: 20, y1: 45, x2: 100, y2: 45, class: "parallel", arrows: "single" },
                { id: "line-bottom", x1: 20, y1: 70, x2: 100, y2: 70, class: "parallel", arrows: "single" },
                { id: "line-trans", x1: 35, y1: 5, x2: 80, y2: 85, class: "transversal" }
            ],
            arcs: [
                { id: "arc-50", vx: 43.4, vy: 20, startAngle: 0, endAngle: 60.6, radius: 10, class: "known" },
                { id: "arc-3", vx: 43.4, vy: 20, startAngle: 60.6, endAngle: 180, radius: 10, class: "unknown" },
                { id: "arc-2", vx: 57.5, vy: 45, startAngle: 60.6, endAngle: 180, radius: 10, class: "unknown" },
                { id: "arc-130", vx: 71.6, vy: 70, startAngle: 240.6, endAngle: 360, radius: 10, class: "known" },
                { id: "arc-1", vx: 71.6, vy: 70, startAngle: 60.6, endAngle: 180, radius: 10, class: "unknown" }
            ],
            labels: [
                { text: "50°", x: 54, y: 26, class: "known-label" },
                { text: "3̂", x: 32, y: 26, class: "unknown-label", id: "lbl-angle3" },
                { text: "2̂", x: 46, y: 51, class: "unknown-label", id: "lbl-angle2" },
                { text: "1̂", x: 60, y: 76, class: "unknown-label", id: "lbl-angle1" },
                { text: "130°", x: 82, y: 64, class: "known-label" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นตรงขนานแนวนอน 3 เส้น และมีเส้นตรงตัดผ่านหนึ่งเส้นเฉียงจากบนซ้ายลงไปล่างขวา</div>",
                highlight: ["line-top", "line-mid", "line-bottom", "line-trans"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาจุดตัดด้านบนสุด มุมประชิดบนเส้นตรงเดียวกันจะรวมกันได้ 180 องศา ดังนั้นมุม 3̂ และมุม 50° ซึ่งอยู่ข้างกันบนเส้นแนวนอนจะต้องรวมกันได้ 180°</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-top", "line-trans", "arc-50", "arc-3", "lbl-angle3"],
                math: "มุม 3̂ = 180° - 50° = 130°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณาจุดตัดด้านล่างสุด ทฤษฎีบทระบุว่า 'มุมตรงข้ามมีขนาดเท่ากัน' ดังนั้นมุม 1̂ และมุม 130° ที่อยู่ตรงข้ามกันพอดีจะมีขนาดเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมตรงข้าม (Opposite Angles)</div>",
                highlight: ["line-bottom", "line-trans", "arc-130", "arc-1", "lbl-angle1"],
                math: "มุม 1̂ = 130°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> เมื่อเส้นแนวนอนขนานกันทั้งหมด มุมที่อยู่ตำแหน่งเดียวกันสัมพัทธ์กับจุดตัด (มุมคู่สมนัย หรือ Corresponding Angles) จะเท่ากัน ทำให้มุม 2̂ เท่ากับมุม 3̂ และเท่ากับมุม 1̂</div><div class='step-theorem-tag'>ทฤษฎี: มุมสมนัยบนเส้นขนาน (Corresponding Angles)</div>",
                highlight: ["line-top", "line-mid", "line-bottom", "line-trans", "arc-1", "arc-2", "arc-3", "lbl-angle2"],
                math: "มุม 2̂ = 130°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปค่ามุมทั้งสามที่หาได้</div>",
                highlight: ["arc-1", "arc-2", "arc-3", "lbl-angle1", "lbl-angle2", "lbl-angle3"],
                math: "คำตอบ: 1̂ = 130°, 2̂ = 130°, 3̂ = 130°"
            }
        ]
    },
    {
        id: 4,
        title: "โจทย์ข้อ 4: ขนานซ้อนในสามเหลี่ยม",
        description: "รูปสามเหลี่ยมคว่ำขนาดใหญ่ มีเส้นคู่ขนานขนาดเล็กสองชุดซ้อนอยู่ด้านใน",
        hint: "หาความสัมพันธ์ของเส้นเฉียงขวาที่มีลูกศรเดี่ยว และเส้นแนวนอนที่มีลูกศรคู่ จากนั้นนำกฎมุมแย้งมาเชื่อมโยงจาก 60° ไปยัง 1̂ แล้วต่อไปยัง 2̂",
        answers: { angle1: 60, angle2: 60 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-top", x1: 15, y1: 20, x2: 95, y2: 20, class: "parallel", arrows: "double" },
                { id: "line-left", x1: 15, y1: 20, x2: 55, y2: 80, class: "geo-line" },
                { id: "line-right", x1: 95, y1: 20, x2: 55, y2: 80, class: "parallel", arrows: "single" },
                { id: "line-mid-horiz", x1: 28.3, y1: 40, x2: 81.7, y2: 40, class: "parallel", arrows: "double" },
                { id: "line-inner-tilted", x1: 45, y1: 40, x2: 58.3, y2: 20, class: "parallel", arrows: "single" }
            ],
            arcs: [
                { id: "arc-60", vx: 81.7, vy: 40, startAngle: 123.7, endAngle: 180, radius: 10, class: "known" },
                { id: "arc-1", vx: 45, vy: 40, startAngle: 303.7, endAngle: 360, radius: 10, class: "unknown" },
                { id: "arc-2", vx: 58.3, vy: 20, startAngle: 123.7, endAngle: 180, radius: 10, class: "unknown" }
            ],
            labels: [
                { text: "60°", x: 70, y: 48, class: "known-label" },
                { text: "1̂", x: 54, y: 34, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 47, y: 26, class: "unknown-label", id: "lbl-angle2" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตเส้นคู่ขนานชุดแรกคือด้านบนสุดของสามเหลี่ยม และเส้นนอนตรงกลาง (สัญลักษณ์ลูกศรคู่ <strong>AB ∥ DE</strong>)</div>",
                highlight: ["line-top", "line-mid-horiz"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> และสังเกตด้านเฉียงขวาของสามเหลี่ยม ขนานกับเส้นเฉียงสั้นข้างใน (สัญลักษณ์ลูกศรเดี่ยว <strong>GF ∥ BC</strong>)</div>",
                highlight: ["line-inner-tilted", "line-right"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณาคู่เส้นเฉียงที่ขนานกัน โดยมีเส้นนอนกลางทำหน้าที่เป็นเส้นตัด จะได้มุม 1̂ เป็นมุมแย้งภายในกับมุมที่มีขนาด 60°</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-inner-tilted", "line-right", "line-mid-horiz", "arc-60", "arc-1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 60°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> ถัดมาพิจารณาคู่เส้นนอนที่ขนานกันด้านบนและตรงกลาง โดยใช้เส้นเฉียงในเป็นเส้นตัด จะได้มุม 2̂ เป็นมุมแย้งภายในสลับฝั่งกับมุม 1̂</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-mid-horiz", "line-inner-tilted", "arc-1", "arc-2", "lbl-angle2"],
                math: "ดังนั้น มุม 2̂ = มุม 1̂ = 60°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปคำตอบของโจทย์ข้อนี้</div>",
                highlight: ["arc-1", "arc-2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 60°, 2̂ = 60°"
            }
        ]
    },
    {
        id: 5,
        title: "โจทย์ข้อ 5: สามเหลี่ยมชนคู่ขนาน",
        description: "เส้นตรงสองเส้นขนานกัน มีสามเหลี่ยมอยู่ตรงกลางโดยมุมยอดจรดเส้นขนานบน",
        hint: "1̂ และ 3̂ หาได้โดยตรงจากมุมแย้งของมุมด้านล่างตามลำดับ จากนั้นใช้ทฤษฎีมุมประชิดบนเส้นตรงเพื่อหา 2̂ และ 4̂",
        answers: { angle1: 70, angle2_plus_3: 110, angle3: 40, angle4: 140 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-top", x1: 15, y1: 20, x2: 105, y2: 20, class: "parallel", arrows: "double" },
                { id: "line-bottom", x1: 105, y1: 70, x2: 15, y2: 70, class: "parallel", arrows: "double" },
                { id: "line-left-trans", x1: 55, y1: 20, x2: 35, y2: 70, class: "transversal" },
                { id: "line-right-trans", x1: 55, y1: 20, x2: 85, y2: 70, class: "transversal" }
            ],
            arcs: [
                { id: "arc-1", vx: 55, vy: 20, startAngle: 111.8, endAngle: 180, radius: 10, class: "unknown" },
                { id: "arc-2", vx: 55, vy: 20, startAngle: 59.0, endAngle: 111.8, radius: 10, class: "unknown" },
                { id: "arc-3", vx: 55, vy: 20, startAngle: 0, endAngle: 59.0, radius: 10, class: "unknown" },
                { id: "arc-70", vx: 35, vy: 70, startAngle: 291.8, endAngle: 360, radius: 10, class: "known" },
                { id: "arc-110", vx: 35, vy: 70, startAngle: 180, endAngle: 291.8, radius: 8, class: "known" },
                { id: "arc-40", vx: 85, vy: 70, startAngle: 180, endAngle: 239.0, radius: 10, class: "known" },
                { id: "arc-4", vx: 85, vy: 70, startAngle: 239.0, endAngle: 360, radius: 10, class: "unknown" }
            ],
            labels: [
                { text: "1̂", x: 42, y: 26, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 55, y: 33, class: "unknown-label", id: "lbl-angle2" },
                { text: "3̂", x: 67, y: 26, class: "unknown-label", id: "lbl-angle3" },
                { text: "110°", x: 20, y: 64, class: "known-label" },
                { text: "70°", x: 45, y: 64, class: "known-label" },
                { text: "40°", x: 75, y: 64, class: "known-label" },
                { text: "4̂", x: 97, y: 62, class: "unknown-label", id: "lbl-angle4" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นตรงขนานแนวนอนบนและล่าง และมีสามเหลี่ยมอยู่ตรงกลางโดยมีจุดยอดแตะเส้นขนานบนพอดี</div>",
                highlight: ["line-top", "line-bottom"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> ใช้กฎมุมแย้งกับเส้นตัดซ้าย จะได้มุม 1̂ เท่ากับมุม 70° ที่ฐานด้านล่างซ้าย</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-left-trans", "arc-70", "arc-1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 70°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> ในทำนองเดียวกัน ใช้กฎมุมแย้งกับเส้นตัดขวา จะได้มุม 3̂ เท่ากับมุม 40° ที่ฐานด้านล่างขวา</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-right-trans", "arc-40", "arc-3", "lbl-angle3"],
                math: "ดังนั้น มุม 3̂ = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> หาค่าของ 2̂ + 3̂: จากรูป มุม 1̂, 2̂, และ 3̂ เรียงกันบนเส้นตรงเดียวกันด้านบน ซึ่งต้องรวมกันได้ 180° จะได้ว่า 2̂ = 180° - (1̂ + 3̂) = 180° - (70° + 40°) = 70° ดังนั้น 2̂ + 3̂ = 70° + 40° = 110°</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-top", "arc-1", "arc-2", "arc-3", "lbl-angle2", "lbl-angle3"],
                math: "ดังนั้น มุม 2̂ + 3̂ = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> หาค่าของมุม 4̂: สังเกตที่เส้นตรงแนวนอนด้านล่าง มุมประชิดบนเส้นตรงเดียวกันต้องรวมกันได้ 180° ดังนั้น 4̂ + 40° = 180°</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-bottom", "arc-40", "arc-4", "lbl-angle4"],
                math: "มุม 4̂ = 180° - 40° = 140°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปผลคำตอบทั้งหมดของข้อ 5</div>",
                highlight: ["arc-1", "arc-2", "arc-3", "arc-4", "lbl-angle1", "lbl-angle3", "lbl-angle4"],
                math: "คำตอบ: 1̂ = 70°, 2̂+3̂ = 110°, 3̂ = 40°, 4̂ = 140°"
            }
        ]
    },
    {
        id: 6,
        title: "โจทย์ข้อ 6: ฟันปลาซิกแซก",
        description: "เส้นหยักสลับฟันปลาที่มีทิศทางขนานกันสลับสองกลุ่ม",
        hint: "เส้นตรงที่มีลูกศรเดี่ยวชี้ขึ้นขวาทั้งหมดขนานกัน และเส้นที่มีลูกศรคู่ชี้ลงขวาขนานกัน ใช้กฎมุมแย้งสะท้อนค่า 40° ไปเรื่อยๆ",
        answers: { angle1: 40, angle2: 40, angle3: 40 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-seg1", x1: 20, y1: 75, x2: 35, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-seg2", x1: 35, y1: 20, x2: 50, y2: 75, class: "parallel", arrows: "double" },
                { id: "line-seg3", x1: 50, y1: 75, x2: 65, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-seg4", x1: 65, y1: 20, x2: 80, y2: 75, class: "parallel", arrows: "double" },
                { id: "line-seg5", x1: 80, y1: 75, x2: 95, y2: 20, class: "parallel", arrows: "single" }
            ],
            arcs: [
                { id: "arc-1", vx: 35, vy: 20, startAngle: 74.7, endAngle: 105.3, radius: 10, class: "unknown" },
                { id: "arc-40", vx: 50, vy: 75, startAngle: 254.7, endAngle: 285.3, radius: 10, class: "known" },
                { id: "arc-2", vx: 65, vy: 20, startAngle: 74.7, endAngle: 105.3, radius: 10, class: "unknown" },
                { id: "arc-3", vx: 80, vy: 75, startAngle: 254.7, endAngle: 285.3, radius: 10, class: "unknown" }
            ],
            labels: [
                { text: "1̂", x: 35, y: 33, class: "unknown-label", id: "lbl-angle1" },
                { text: "40°", x: 50, y: 62, class: "known-label" },
                { text: "2̂", x: 65, y: 33, class: "unknown-label", id: "lbl-angle2" },
                { text: "3̂", x: 80, y: 62, class: "unknown-label", id: "lbl-angle3" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตชุดเส้นคู่ขนาน 2 กลุ่มที่สลับทิศทางกันคือ กลุ่มลูกศรเดี่ยวชี้ขึ้นขวา และกลุ่มลูกศรคู่ชี้ลงขวา</div>",
                highlight: ["line-seg1", "line-seg2", "line-seg3", "line-seg4", "line-seg5"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาเส้นลูกศรเดี่ยวคู่แรกคือเส้นที่ 1 และ 3 โดยใช้เส้นที่ 2 เป็นเส้นตัด จะพบว่ามุม 1̂ และมุม 40° เป็นมุมแย้งภายในที่มีขนาดเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-seg1", "line-seg3", "line-seg2", "arc-1", "arc-40", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณาเส้นลูกศรคู่ที่เป็นเส้นที่ 2 และ 4 โดยใช้เส้นที่ 3 เป็นเส้นตัด จะพบว่ามุม 40° และมุม 2̂ เป็นมุมแย้งภายในเช่นเดียวกัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-seg2", "line-seg4", "line-seg3", "arc-40", "arc-2", "lbl-angle2"],
                math: "ดังนั้น มุม 2̂ = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> ในทำนองเดียวกัน พิจารณาเส้นลูกศรเดี่ยวคู่ที่สองคือเส้นที่ 3 และ 5 โดยใช้เส้นที่ 4 เป็นเส้นตัด จะได้มุม 2̂ และมุม 3̂ เป็นมุมแย้งซึ่งมีค่าเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-seg3", "line-seg5", "line-seg4", "arc-2", "arc-3", "lbl-angle3"],
                math: "ดังนั้น มุม 3̂ = มุม 2̂ = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปค่ามุมทั้งสามจุดมีขนาด 40 องศาเท่ากันทั้งหมด</div>",
                highlight: ["arc-1", "arc-2", "arc-3", "lbl-angle1", "lbl-angle2", "lbl-angle3"],
                math: "คำตอบ: 1̂ = 40°, 2̂ = 40°, 3̂ = 40°"
            }
        ]
    },
    {
        id: 7,
        title: "โจทย์ข้อ 7: คางหมูและเส้นตัดขนาน",
        description: "สี่เหลี่ยมด้านขนานเอียง มีเส้นตัดเฉียงขวางขนานกับด้านซ้าย และมีเส้นทแยงมุมลากผ่าน",
        hint: "มองคู่ขนานแนวนอน (ลูกศรคู่) เป็นหลัก ใช้เส้นตัดเฉียงยาวเพื่อหา 1̂ และใช้เส้นทแยงมุมเป็นเส้นตัดเพื่อหา 2̂",
        answers: { angle1: 65, angle2: 20 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-top", x1: 20, y1: 20, x2: 100, y2: 25, class: "parallel", arrows: "double" },
                { id: "line-bottom", x1: 30, y1: 70, x2: 75, y2: 70, class: "parallel", arrows: "double" },
                { id: "line-left", x1: 30, y1: 70, x2: 20, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-inner", x1: 75, y1: 70, x2: 65, y2: 23, class: "parallel", arrows: "single" },
                { id: "line-right-boundary", x1: 75, y1: 70, x2: 100, y2: 25, class: "geo-line" },
                { id: "line-diag", x1: 30, y1: 70, x2: 100, y2: 25, class: "transversal" }
            ],
            arcs: [
                { id: "arc-65", vx: 65, vy: 23, startAngle: 3.3, endAngle: 78.0, radius: 10, class: "known" },
                { id: "arc-1", vx: 75, vy: 70, startAngle: 180, endAngle: 258.0, radius: 10, class: "unknown" },
                { id: "arc-20", vx: 30, vy: 70, startAngle: 327.3, endAngle: 360, radius: 12, class: "known" },
                { id: "arc-2", vx: 100, vy: 25, startAngle: 147.3, endAngle: 183.6, radius: 12, class: "unknown" }
            ],
            labels: [
                { text: "65°", x: 74, y: 32, class: "known-label" },
                { text: "1̂", x: 67, y: 60, class: "unknown-label", id: "lbl-angle1" },
                { text: "20°", x: 48, y: 64, class: "known-label" },
                { text: "2̂", x: 88, y: 30, class: "unknown-label", id: "lbl-angle2" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นตรงแนวนอนที่ขนานกันคือ ขอบบนและขอบล่าง (ลูกศรคู่) และคู่ขอบเฉียงซ้ายกับเส้นเฉียงข้างในที่ขนานกัน (ลูกศรเดี่ยว)</div>",
                highlight: ["line-top", "line-bottom", "line-left", "line-inner"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> ใช้คู่เส้นขนานแนวนอน (บนและล่าง) โดยมีเส้นตรงแนวดิ่งเฉียงข้างในเป็นเส้นตัด จะได้มุม 1̂ เป็นมุมแย้งภายในสลับฝั่งกับมุม 65° ที่กำหนดให้</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-inner", "arc-65", "arc-1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 65°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> ใช้คู่เส้นขนานคู่เดิม (บนและล่าง) แต่เปลี่ยนมาใช้เส้นทแยงมุมยาวพาดเฉียงเป็นเส้นตัด จะพบว่ามุม 2̂ ด้านบนขวาและมุม 20° ด้านล่างซ้าย เป็นมุมแย้งภายในกันเช่นกัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-diag", "arc-20", "arc-2", "lbl-angle2"],
                math: "ดังนั้น มุม 2̂ = 20°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปเฉลยค่ามุมทั้งสองจุดของข้อ 7</div>",
                highlight: ["arc-1", "arc-2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 65°, 2̂ = 20°"
            }
        ]
    },
    {
        id: 8,
        title: "โจทย์ข้อ 8: รูปทรงหกเหลี่ยม",
        description: "รูปทรงเรขาคณิตคล้ายหกเหลี่ยม มีคู่ขนานสองชุด และมีเส้นทแยงตัดเฉียงเชื่อมขอบสองฝั่ง",
        hint: "คู่ขนานแนวนอนช่วยหา 1̂ จากมุมแย้ง และคู่ขนานเฉียงช่วยหา 2̂ จากทฤษฎีบทมุมสมนัยตรงจุดตัด",
        answers: { angle1: 40, angle2: 95 },
        viewBox: "0 0 120 90",
        elements: {
            lines: [
                { id: "line-top", x1: 40, y1: 20, x2: 80, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-bottom", x1: 80, y1: 70, x2: 40, y2: 70, class: "parallel", arrows: "single" },
                { id: "line-left-oblique", x1: 15, y1: 50, x2: 40, y2: 20, class: "parallel", arrows: "double" },
                { id: "line-right-oblique", x1: 80, y1: 70, x2: 105, y2: 40, class: "parallel", arrows: "double" },
                { id: "line-left-bottom", x1: 15, y1: 50, x2: 40, y2: 70, class: "geo-line" },
                { id: "line-right-top", x1: 80, y1: 20, x2: 105, y2: 40, class: "geo-line" },
                { id: "line-trans", x1: 28, y1: 5, x2: 92, y2: 85, class: "transversal" }
            ],
            arcs: [
                { id: "arc-95", vx: 40, vy: 20, startAngle: 51.3, endAngle: 129.8, radius: 10, class: "known" },
                { id: "arc-40", vx: 40, vy: 20, startAngle: 0, endAngle: 51.3, radius: 12, class: "known" },
                { id: "arc-1", vx: 80, vy: 70, startAngle: 180, endAngle: 231.3, radius: 12, class: "unknown" },
                { id: "arc-2", vx: 80, vy: 70, startAngle: 231.3, endAngle: 309.8, radius: 10, class: "unknown" }
            ],
            labels: [
                { text: "95°", x: 37, y: 31, class: "known-label" },
                { text: "40°", x: 52, y: 26, class: "known-label" },
                { text: "1̂", x: 67, y: 64, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 80, y: 58, class: "unknown-label", id: "lbl-angle2" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตเส้นขนานคู่แนวนอน บน-ล่าง (ลูกศรเดี่ยว <strong>AB ∥ CD</strong>) และคู่แนวเฉียง ซ้ายบน-ขวาล่าง (ลูกศรคู่ <strong>ML ∥ RK</strong>)</div>",
                highlight: ["line-top", "line-bottom", "line-left-oblique", "line-right-oblique"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาคู่เส้นขนานแนวนอน บน-ล่าง โดยมีเส้นตรงเฉียงยาวทำหน้าที่เป็นเส้นตัด จะได้มุม 1̂ ด้านล่างและมุม 40° ด้านบน เป็นมุมแย้งภายในที่มีขนาดเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-trans", "arc-40", "arc-1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> ต่อมาพิจารณาคู่เส้นเฉียงคู่ขนาน (ลูกศรคู่) โดยมีเส้นเฉียงยาวเป็นเส้นตัด จะพบว่ามุม 2̂ ด้านขวาและมุม 95° ด้านซ้าย เป็นมุมสมนัยซึ่งอยู่บนฝั่งเดียวกันของเส้นตัดตรงตำแหน่งขนาน</div><div class='step-theorem-tag'>ทฤษฎี: มุมสมนัย (Corresponding Angles)</div>",
                highlight: ["line-left-oblique", "line-right-oblique", "line-trans", "arc-95", "arc-2", "lbl-angle2"],
                math: "ดังนั้น มุม 2̂ = 95°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปผลคำตอบของข้อ 8</div>",
                highlight: ["arc-1", "arc-2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 40°, 2̂ = 95°"
            }
        ]
    }
];

// 2. DATA DEFINITIONS FOR WORKSHEET 2 (มุมภายในบนข้างเดียวกัน)
const WORKSHEET_2 = [
    {
        id: 1,
        title: "โจทย์ข้อ 1: มุมภายในร่วมและมุมตรงข้าม",
        description: "เส้นตรงขนานสองเส้นมีเส้นตัดเฉียงผ่าน ทำให้เกิดมุมภายในร่วมและมุมตรงข้าม",
        hint: "มุม 2̂ และมุม 105° เป็นมุมภายในบนข้างเดียวกันของเส้นตัด ซึ่งรวมกันได้ 180° และมุม 1̂ เป็นมุมตรงข้ามกับมุม 2̂",
        answers: { angle1: 75, angle2: 75 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-top", x1: 15, y1: 45, x2: 85, y2: 10, class: "parallel", arrows: "single" },
                { id: "line-bottom", x1: 45, y1: 75, x2: 115, y2: 40, class: "parallel", arrows: "single" },
                { id: "line-trans", x1: 30, y1: 15, x2: 90, y2: 75, class: "transversal" }
            ],
            arcs: [
                { id: "arc-angle2", vx: 45, vy: 30, startAngle: 45, endAngle: 153.4, radius: 10, class: "unknown" },
                { id: "arc-angle1", vx: 45, vy: 30, startAngle: 225, endAngle: 333.4, radius: 10, class: "unknown" },
                { id: "arc-105", vx: 75, vy: 60, startAngle: 153.4, endAngle: 225, radius: 10, class: "known" }
            ],
            labels: [
                { text: "1̂", x: 52, y: 22, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 34, y: 38, class: "unknown-label", id: "lbl-angle2" },
                { text: "105°", x: 62, y: 52, class: "known-label" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นขนานที่มีลูกศรเส้นเดียวกำกับอยู่คือ เส้นขนานเฉียงขึ้นสองเส้น โดยมีเส้นทแยงลงทำหน้าที่เป็นเส้นตัด</div>",
                highlight: ["line-top", "line-bottom", "line-trans"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณามุมภายในร่วมที่อยู่บนฝั่งซ้ายของเส้นตัด คือมุม 2̂ และมุม 105° ซึ่งทฤษฎีบทระบุว่า 'มุมภายในร่วมกันบนข้างเดียวกันของเส้นตัด จะรวมกันได้ 180°'</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-trans", "arc-105", "arc-angle2", "lbl-angle2"],
                math: "มุม 2̂ = 180° - 105° = 75°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> เมื่อสังเกตที่จุดตัดด้านบน มุม 1̂ และมุม 2̂ มีตำแหน่งตรงข้ามกันพอดี ซึ่งทฤษฎีระบุว่า 'มุมตรงข้ามมีขนาดเท่ากัน'</div><div class='step-theorem-tag'>ทฤษฎี: มุมตรงข้าม (Opposite Angles)</div>",
                highlight: ["line-trans", "line-top", "arc-angle2", "arc-angle1", "lbl-angle1"],
                math: "ดังนั้น มุม 1̂ = มุม 2̂ = 75°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปเฉลยค่ามุมทั้งสองจุดของข้อนี้</div>",
                highlight: ["arc-angle1", "arc-angle2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 75°, 2̂ = 75°"
            }
        ]
    },
    {
        id: 2,
        title: "โจทย์ข้อ 2: มุมในร่วมและมุมเส้นตรง",
        description: "เส้นตรงสองเส้นขนานเฉียงขึ้นขวา เชื่อมต่อกันด้วยเส้นตัดขวางแนวนอน",
        hint: "มุม 1̂ และมุม 40° เป็นมุมภายในที่อยู่บนข้างเดียวกันของเส้นตัดแนวนอน (ด้านบน) ซึ่งต้องรวมกันได้ 180° และมุม 2̂ อยู่บนเส้นตรงเดียวกับมุม 1̂",
        answers: { angle1: 140, angle2: 40 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-left", x1: 25, y1: 21, x2: 70, y2: 75, class: "parallel", arrows: "single" },
                { id: "line-right", x1: 55, y1: 21, x2: 100, y2: 75, class: "parallel", arrows: "single" },
                { id: "line-trans", x1: 45, y1: 45, x2: 75, y2: 45, class: "transversal" }
            ],
            arcs: [
                { id: "arc-40", vx: 75, vy: 45, startAngle: 180, endAngle: 230.2, radius: 10, class: "known" },
                { id: "arc-angle1", vx: 45, vy: 45, startAngle: 230.2, endAngle: 360, radius: 10, class: "unknown" },
                { id: "arc-angle2", vx: 45, vy: 45, startAngle: 0, endAngle: 50.2, radius: 12, class: "unknown" }
            ],
            labels: [
                { text: "40°", x: 64, y: 39, class: "known-label" },
                { text: "1̂", x: 53, y: 36, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 53, y: 53, class: "unknown-label", id: "lbl-angle2" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นเฉียงขวาขนานกัน โดยมีเส้นตรงแนวนอนเชื่อมต่อสั้นๆ ทำหน้าที่เป็นเส้นตัดขวาง</div>",
                highlight: ["line-left", "line-right", "line-trans"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณามุมภายในร่วมด้านบนของเส้นตัดขวาง คือมุม 1̂ และมุม 40° ซึ่งผลรวมของมุมภายในร่วมกันจะต้องเท่ากับ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-left", "line-right", "line-trans", "arc-40", "arc-angle1", "lbl-angle1"],
                math: "มุม 1̂ = 180° - 40° = 140°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> สังเกตที่เส้นเฉียงซ้าย มุม 1̂ และมุม 2̂ อยู่ประชิดกันบนเส้นตรงเส้นเดียวกันพอดี จึงรวมกันได้ 180 องศา (หรือมองเป็นมุมแย้งของ 40° ก็ได้)</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-left", "line-trans", "arc-angle1", "arc-angle2", "lbl-angle2"],
                math: "มุม 2̂ = 180° - 140° = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปเฉลยค่ามุมทั้งสองจุดของโจทย์ข้อนี้</div>",
                highlight: ["arc-angle1", "arc-angle2", "lbl-angle1", "lbl-angle2"],
                math: "คำตอบ: 1̂ = 140°, 2̂ = 40°"
            }
        ]
    },
    {
        id: 3,
        title: "โจทย์ข้อ 3: มุมประชิดร่วมเส้นขนาน",
        description: "เส้นตรงขนานสองเส้นตัดด้วยเส้นขวางแนวนอน หาค่าของมุม 1̂, 2̂ และ 3̂",
        hint: "ที่จุดตัดขวา มุม 3̂ และมุม 50° อยู่บนเส้นตรงเดียวกัน จึงรวมกันได้ 180° จากนั้นใช้กฎมุมภายในร่วมกันหามุม 1̂ และ 2̂",
        answers: { angle1: 50, angle2: 130, angle3: 130 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-left", x1: 20, y1: 75, x2: 65, y2: 21, class: "parallel", arrows: "single" },
                { id: "line-right", x1: 50, y1: 75, x2: 95, y2: 21, class: "parallel", arrows: "single" },
                { id: "line-trans", x1: 45, y1: 45, x2: 75, y2: 45, class: "transversal" }
            ],
            arcs: [
                { id: "arc-angle1", vx: 45, vy: 45, startAngle: 309.8, endAngle: 360, radius: 10, class: "unknown" },
                { id: "arc-angle2", vx: 45, vy: 45, startAngle: 0, endAngle: 129.8, radius: 10, class: "unknown" },
                { id: "arc-angle3", vx: 75, vy: 45, startAngle: 180, endAngle: 309.8, radius: 10, class: "unknown" },
                { id: "arc-50", vx: 75, vy: 45, startAngle: 129.8, endAngle: 180, radius: 12, class: "known" }
            ],
            labels: [
                { text: "1̂", x: 53, y: 39, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 53, y: 53, class: "unknown-label", id: "lbl-angle2" },
                { text: "3̂", x: 68, y: 39, class: "unknown-label", id: "lbl-angle3" },
                { text: "50°", x: 68, y: 53, class: "known-label" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นเฉียงคู่ขนาน และเส้นตัดขวางแนวนอนที่เชื่อมตรงกลาง</div>",
                highlight: ["line-left", "line-right", "line-trans"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาจุดตัดฝั่งขวา: มุม 3̂ และมุม 50° อยู่ประชิดกันบนแนวเส้นตรงเดียวกัน จึงรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-right", "line-trans", "arc-50", "arc-angle3", "lbl-angle3"],
                math: "มุม 3̂ = 180° - 50° = 130°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณามุมภายในร่วมด้านบนของเส้นตัดขวาง: มุม 1̂ และมุม 3̂ จะรวมกันได้ 180 องศา (หรือใช้กฎมุมแย้ง จะได้มุม 1̂ เท่ากับมุม 50° ด้านล่างขวา)</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-left", "line-right", "line-trans", "arc-angle3", "arc-angle1", "lbl-angle1"],
                math: "มุม 1̂ = 180° - 130° = 50°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> พิจารณามุม 2̂ บนเส้นเฉียงซ้าย: อยู่ประชิดกับมุม 1̂ บนเส้นตรงขอบซ้าย จึงรวมกันได้ 180 องศา (หรือแย้งสลับกับมุม 3̂)</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-left", "line-trans", "arc-angle1", "arc-angle2", "lbl-angle2"],
                math: "มุม 2̂ = 180° - 50° = 130°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปค่ามุมทั้งสามจุดที่หาได้</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "lbl-angle1", "lbl-angle2", "lbl-angle3"],
                math: "คำตอบ: 1̂ = 50°, 2̂ = 130°, 3̂ = 130°"
            }
        ]
    },
    {
        id: 4,
        title: "โจทย์ข้อ 4: ตารางเส้นขนานสองคู่",
        description: "เส้นคู่ขนานสองชุดตัดกัน เกิดเป็นรูปสี่เหลี่ยมด้านขนานและมุมต่างๆ",
        hint: "มุมตรงข้ามมีขนาดเท่ากัน มุมภายในบนข้างเดียวกันของเส้นตัดรวมกันได้ 180° ใช้กฎเหล่านี้ไล่หาคำตอบจากมุม 25°",
        answers: { angle1: 25, angle2: 25, angle3: 155, angle4: 155, angle5: 25 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-p1", x1: 15, y1: 85, x2: 50, y2: 15, class: "parallel", arrows: "double" },
                { id: "line-p2", x1: 45, y1: 85, x2: 80, y2: 15, class: "parallel", arrows: "double" },
                { id: "line-q1", x1: 20, y1: 45, x2: 100, y2: 5, class: "parallel", arrows: "single" },
                { id: "line-q2", x1: 10, y1: 80, x2: 90, y2: 40, class: "parallel", arrows: "single" }
            ],
            arcs: [
                { id: "arc-angle3", vx: 60, vy: 55, startAngle: 153.4, endAngle: 296.6, radius: 8, class: "unknown" },
                { id: "arc-25", vx: 60, vy: 55, startAngle: 296.6, endAngle: 333.4, radius: 8, class: "known" },
                { id: "arc-angle1", vx: 80, vy: 15, startAngle: 116.6, endAngle: 153.4, radius: 8, class: "unknown" },
                { id: "arc-angle2", vx: 80, vy: 15, startAngle: 296.6, endAngle: 333.4, radius: 8, class: "unknown" },
                { id: "arc-angle4", vx: 40, vy: 35, startAngle: 333.4, endAngle: 476.6, radius: 8, class: "unknown" },
                { id: "arc-angle5", vx: 20, vy: 75, startAngle: 296.6, endAngle: 333.4, radius: 8, class: "unknown" }
            ],
            labels: [
                { text: "1̂", x: 72, y: 25, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 88, y: 10, class: "unknown-label", id: "lbl-angle2" },
                { text: "3̂", x: 52, y: 48, class: "unknown-label", id: "lbl-angle3" },
                { text: "25°", x: 68, y: 50, class: "known-label" },
                { text: "4̂", x: 48, y: 45, class: "unknown-label", id: "lbl-angle4" },
                { text: "5̂", x: 28, y: 70, class: "unknown-label", id: "lbl-angle5" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตสัญลักษณ์คู่เส้นขนานสองกลุ่ม: กลุ่มลูกศรเดี่ยว <strong>Q₁ ∥ Q₂</strong> และกลุ่มลูกศรคู่ <strong>P₁ ∥ P₂</strong> ซึ่งตัดกันเป็นรูปสี่เหลี่ยมด้านขนานตรงกลาง</div>",
                highlight: ["line-p1", "line-p2", "line-q1", "line-q2"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> ที่จุดตัดขวาล่าง มุม 3̂ และมุมที่มีขนาด 25° เป็นมุมที่ประชิดกันบนเส้นตรงเดียวกันของแนวขวาง (หรือมุมร่วมเส้นขนาน) จะรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-p2", "line-q2", "arc-25", "arc-angle3", "lbl-angle3"],
                math: "ดังนั้น มุม 3̂ = 180° - 25° = 155°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณาคู่เส้นขนานลูกศรเดี่ยว (Q) โดยมีเส้น P₂ เป็นเส้นตัด: มุม 1̂ และมุม 3̂ เป็นมุมภายในร่วมกันบนข้างเดียวกัน ซึ่งต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-q1", "line-q2", "line-p2", "arc-angle3", "arc-angle1", "lbl-angle1"],
                math: "จะได้ มุม 1̂ = 180° - 155° = 25°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> ที่จุดตัดขวาบน มุม 2̂ อยู่ตรงข้ามกับมุม 1̂ จึงมีขนาดเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมตรงข้าม (Opposite Angles)</div>",
                highlight: ["line-q1", "line-p2", "arc-angle1", "arc-angle2", "lbl-angle2"],
                math: "มุม 2̂ = มุม 1̂ = 25°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> ในทำนองเดียวกัน มุม 4̂ เป็นมุมตรงข้ามภายในสี่เหลี่ยมด้านขนานกับมุม 3̂ จึงมีขนาดเท่ากัน (หรือมุมร่วมเส้นขนาน)</div><div class='step-theorem-tag'>ทฤษฎี: รูปสี่เหลี่ยมด้านขนาน (Parallelogram Properties)</div>",
                highlight: ["line-p1", "line-p2", "line-q1", "arc-angle3", "arc-angle4", "lbl-angle4"],
                math: "จะได้ มุม 4̂ = มุม 3̂ = 155°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 6:</strong> ที่จุดตัดซ้ายล่าง มุม 5̂ เป็นมุมภายในร่วมแนวตั้งกับมุม 4̂ บนขอบเส้นขนานซ้ายสุด จึงต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-p1", "line-q2", "arc-angle4", "arc-angle5", "lbl-angle5"],
                math: "มุม 5̂ = 180° - 155° = 25°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปเฉลยคำตอบมุมทั้งหมด 5 จุดที่หาได้</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "arc-angle4", "arc-angle5", "lbl-angle1", "lbl-angle2", "lbl-angle3", "lbl-angle4", "lbl-angle5"],
                math: "คำตอบ: 1̂=25°, 2̂=25°, 3̂=155°, 4̂=155°, 5̂=25°"
            }
        ]
    },
    {
        id: 5,
        title: "โจทย์ข้อ 5: สามเหลี่ยมตัดขนาน",
        description: "เส้นตรงขนานสองเส้นถูกตัดด้วยเส้นตรงสองเส้นที่ไขว้เป็นสามเหลี่ยมด้านบน",
        hint: "ที่ฝั่งซ้าย มุม 1̂ และ 60° เป็นมุมภายในร่วมกันบนข้างเดียวกัน จึงได้ 1̂ = 120° และ 2̂ = 60° ส่วนฝั่งขวาใช้กฎมุมประชิดเส้นตรงหาสามส่วนที่เหลือ",
        answers: { angle1: 120, angle2: 60, angle3: 40, angle4: 140, angle5: 140 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-top", x1: 105, y1: 35, x2: 15, y2: 35, class: "parallel", arrows: "double" },
                { id: "line-bottom", x1: 105, y1: 70, x2: 15, y2: 70, class: "parallel", arrows: "double" },
                { id: "line-left", x1: 58, y1: 4, x2: 16, y2: 77, class: "transversal" },
                { id: "line-right", x1: 52, y1: 4, x2: 94, y2: 77, class: "transversal" }
            ],
            arcs: [
                { id: "arc-60", vx: 40, vy: 35, startAngle: 120.3, endAngle: 180, radius: 8, class: "known" },
                { id: "arc-angle1", vx: 20, vy: 70, startAngle: 120.3, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-angle2", vx: 20, vy: 70, startAngle: 300.3, endAngle: 420.3, radius: 8, class: "unknown" },
                { id: "arc-angle5", vx: 70, vy: 35, startAngle: 59.7, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-40", vx: 70, vy: 35, startAngle: 0, endAngle: 59.7, radius: 8, class: "known" },
                { id: "arc-angle3", vx: 90, vy: 70, startAngle: 180, endAngle: 239.7, radius: 8, class: "unknown" },
                { id: "arc-angle4", vx: 90, vy: 70, startAngle: 239.7, endAngle: 360, radius: 8, class: "unknown" }
            ],
            labels: [
                { text: "60°", x: 28, y: 43, class: "known-label" },
                { text: "1̂", x: 12, y: 63, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 28, y: 63, class: "unknown-label", id: "lbl-angle2" },
                { text: "5̂", x: 62, y: 43, class: "unknown-label", id: "lbl-angle5" },
                { text: "40°", x: 78, y: 43, class: "known-label" },
                { text: "3̂", x: 82, y: 63, class: "unknown-label", id: "lbl-angle3" },
                { text: "4̂", x: 98, y: 63, class: "unknown-label", id: "lbl-angle4" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นขนานแนวนอน (บนและล่าง) ซึ่งขนานกันตามสัญลักษณ์ลูกศรคู่ โดยมีเส้นตัดไขว้เฉียงสองเส้นเป็นข้างสี่เหลี่ยมด้านล่างและยอดสามเหลี่ยมด้านบน</div>",
                highlight: ["line-top", "line-bottom", "line-left", "line-right"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาเส้นตัดฝั่งซ้าย: มุม 1̂ และมุม 60° ด้านบน เป็นมุมภายในที่อยู่บนฝั่งเดียวกันของเส้นตัด ซึ่งจะต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-left", "arc-60", "arc-angle1", "lbl-angle1"],
                math: "มุม 1̂ = 180° - 60° = 120°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> หาค่ามุม 2̂: สังเกตมุม 1̂ และมุม 2̂ เรียงกันประชิดบนเส้นตรงแนวนอน จึงต้องรวมกันได้ 180 องศา (หรือแย้งสลับกับมุม 60° ด้านบน)</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-bottom", "line-left", "arc-angle1", "arc-angle2", "lbl-angle2"],
                math: "มุม 2̂ = 180° - 120° = 60°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> พิจารณาเส้นตัดฝั่งขวา จุดตัดขวาบน: มุม 5̂ ประชิดกันบนเส้นตรงเส้นเดียวกับมุม 40° จึงต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-top", "line-right", "arc-40", "arc-angle5", "lbl-angle5"],
                math: "มุม 5̂ = 180° - 40° = 140°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> พิจารณาแนวเส้นคู่ขนานฝั่งขวา: มุม 4̂ และมุม 40° เป็นมุมภายในร่วมกันที่อยู่บนฝั่งเดียวกันของเส้นตัด จึงรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-right", "arc-40", "arc-angle4", "lbl-angle4"],
                math: "จะได้ มุม 4̂ = 180° - 40° = 140°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 6:</strong> หามุม 3̂: ประชิดอยู่บนเส้นตรงด้านล่างกับมุม 4̂ จึงรวมกันได้ 180 องศา (หรือสมนัย/แย้งสลับกับมุม 40° ด้านบน)</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-bottom", "line-right", "arc-angle4", "arc-angle3", "lbl-angle3"],
                math: "มุม 3̂ = 180° - 140° = 40°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปคำตอบของทั้ง 5 มุมที่หาได้</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "arc-angle4", "arc-angle5", "lbl-angle1", "lbl-angle2", "lbl-angle3", "lbl-angle4", "lbl-angle5"],
                math: "คำตอบ: 1̂=120°, 2̂=60°, 3̂=40°, 4̂=140°, 5̂=140°"
            }
        ]
    },
    {
        id: 6,
        title: "โจทย์ข้อ 6: รูปสี่เหลี่ยมด้านขนานตัด",
        description: "เส้นตรงคู่ขนานแนวนอนสองเส้น ตัดด้วยเส้นคู่ขนานแนวเฉียงสองเส้น",
        hint: "สี่เหลี่ยมในรูปเป็นสี่เหลี่ยมด้านขนาน ซึ่งมุมตรงข้ามมีขนาดเท่ากัน และมุมประชิดรวมกันได้ 180° ใช้ความสัมพันธ์นี้ไล่หาคำตอบจากมุม 70°",
        answers: { angle1: 110, angle2: 110, angle3: 110, angle4: 70, angle5: 110 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-top", x1: 105, y1: 35, x2: 15, y2: 35, class: "parallel", arrows: "double" },
                { id: "line-bottom", x1: 105, y1: 70, x2: 15, y2: 70, class: "parallel", arrows: "double" },
                { id: "line-left", x1: 43, y1: 80, x2: 61, y2: 20, class: "parallel", arrows: "single" },
                { id: "line-right", x1: 78, y1: 80, x2: 96, y2: 20, class: "parallel", arrows: "single" },
                // right triangle lines
                { id: "line-t1", x1: 91, y1: 35, x2: 112, y2: 52, class: "geo-line" },
                { id: "line-t2", x1: 81, y1: 70, x2: 112, y2: 52, class: "geo-line" }
            ],
            arcs: [
                { id: "arc-angle2", vx: 56, vy: 35, startAngle: 180, endAngle: 286.7, radius: 8, class: "unknown" },
                { id: "arc-angle1", vx: 56, vy: 35, startAngle: 0, endAngle: 106.7, radius: 8, class: "unknown" },
                { id: "arc-angle3", vx: 91, vy: 35, startAngle: 180, endAngle: 286.7, radius: 8, class: "unknown" },
                { id: "arc-70", vx: 91, vy: 35, startAngle: 106.7, endAngle: 180, radius: 8, class: "known" },
                { id: "arc-angle5", vx: 81, vy: 70, startAngle: 180, endAngle: 286.7, radius: 8, class: "unknown" },
                { id: "arc-angle4", vx: 81, vy: 70, startAngle: 286.7, endAngle: 360, radius: 8, class: "unknown" }
            ],
            labels: [
                { text: "2̂", x: 46, y: 28, class: "unknown-label", id: "lbl-angle2" },
                { text: "1̂", x: 62, y: 42, class: "unknown-label", id: "lbl-angle1" },
                { text: "3̂", x: 81, y: 28, class: "unknown-label", id: "lbl-angle3" },
                { text: "70°", x: 80, y: 43, class: "known-label" },
                { text: "5̂", x: 72, y: 63, class: "unknown-label", id: "lbl-angle5" },
                { text: "4̂", x: 88, y: 63, class: "unknown-label", id: "lbl-angle4" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นขนานแนวนอน (ลูกศรคู่) และเส้นเฉียงที่ขนานกันเช่นเดียวกัน (ลูกศรเดี่ยว) ประกอบกันเกิดเป็นรูปสี่เหลี่ยมด้านขนานตรงกลาง</div>",
                highlight: ["line-top", "line-bottom", "line-left", "line-right"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> ที่จุดตัดขวาบน มุม 3̂ และมุม 70° เป็นมุมประชิดกันบนเส้นตรงเดียวกันของแนวขนาน จะต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-top", "line-right", "arc-70", "arc-angle3", "lbl-angle3"],
                math: "มุม 3̂ = 180° - 70° = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> พิจารณาคู่เส้นเฉียงคู่ขนาน (ลูกศรเดี่ยว) โดยมีเส้นนอนบนเป็นเส้นตัด: มุม 1̂ และมุม 70° เป็นมุมภายในร่วมกันที่อยู่บนฝั่งเดียวกันของเส้นตัด จึงรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-left", "line-right", "line-top", "arc-70", "arc-angle1", "lbl-angle1"],
                math: "จะได้ มุม 1̂ = 180° - 70° = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> หามุม 2̂: มุม 2̂ เป็นมุมตรงข้ามกับมุม 1̂ ที่จุดตัดซ้ายบน จึงมีขนาดเท่ากันพอดี</div><div class='step-theorem-tag'>ทฤษฎี: มุมตรงข้าม (Opposite Angles)</div>",
                highlight: ["line-left", "line-top", "arc-angle1", "arc-angle2", "lbl-angle2"],
                math: "มุม 2̂ = มุม 1̂ = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> พิจารณาคู่เส้นขนานแนวเฉียง: มุม 5̂ และมุม 3̂ เป็นมุมสมนัยกันบนจุดตัดของเส้นตรงเดียวกัน จึงมีขนาดเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมสมนัยบนเส้นขนาน (Corresponding Angles)</div>",
                highlight: ["line-left", "line-right", "line-top", "arc-angle3", "arc-angle5", "lbl-angle5"],
                math: "จะได้ มุม 5̂ = มุม 3̂ = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 6:</strong> หามุม 4̂: ประชิดอยู่บนเส้นตรงล่างร่วมกับมุม 5̂ จึงรวมกันได้ 180 องศา (หรือแย้งสลับมุมภายในกับมุม 70° ด้านบน)</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-bottom", "line-right", "arc-angle5", "arc-angle4", "lbl-angle4"],
                math: "มุม 4̂ = 180° - 110° = 70°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปค่ามุมทั้งห้าจุดของแบบฝึกหัดข้อนี้</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "arc-angle4", "arc-angle5", "lbl-angle1", "lbl-angle2", "lbl-angle3", "lbl-angle4", "lbl-angle5"],
                math: "คำตอบ: 1̂=110°, 2̂=110°, 3̂=110°, 4̂=70°, 5̂=110°"
            }
        ]
    },
    {
        id: 7,
        title: "โจทย์ข้อ 7: สามเหลี่ยมในเส้นขนาน",
        description: "รูปสามเหลี่ยมขนาดใหญ่ตัดผ่านเส้นคู่ขนานแนวนอนสองเส้น",
        hint: "ฝั่งซ้าย: $\angle 3$ และ $70^\circ$ เป็นมุมภายในร่วมกัน จึงรวมกันได้ $180^\circ$ ฝั่งขวา: $\angle 1$ และ $45^\circ$ ก็เป็นมุมภายในร่วมกันบนเส้นตัดขวา",
        answers: { angle1: 135, angle2: 45, angle3: 110, angle4: 70, angle5: 135, angle6: 110 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-top", x1: 15, y1: 35, x2: 105, y2: 35, class: "parallel", arrows: "single" },
                { id: "line-bottom", x1: 15, y1: 70, x2: 105, y2: 70, class: "parallel", arrows: "single" },
                { id: "line-left", x1: 53, y1: 7.5, x2: 23, y2: 82.5, class: "transversal" },
                { id: "line-right", x1: 45, y1: 10, x2: 115, y2: 80, class: "transversal" }
            ],
            arcs: [
                { id: "arc-65", vx: 50, vy: 15, startAngle: 45, endAngle: 111.8, radius: 10, class: "known" },
                { id: "arc-angle3", vx: 42, vy: 35, startAngle: 0, endAngle: 111.8, radius: 8, class: "unknown" },
                { id: "arc-angle4", vx: 42, vy: 35, startAngle: 111.8, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-angle1", vx: 70, vy: 35, startAngle: 45, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-angle2", vx: 70, vy: 35, startAngle: 0, endAngle: 45, radius: 8, class: "unknown" },
                { id: "arc-70", vx: 28, vy: 70, startAngle: 291.8, endAngle: 360, radius: 8, class: "known" },
                { id: "arc-angle6", vx: 28, vy: 70, startAngle: 180, endAngle: 291.8, radius: 8, class: "unknown" },
                { id: "arc-45", vx: 105, vy: 70, startAngle: 180, endAngle: 225, radius: 8, class: "known" },
                { id: "arc-angle5", vx: 105, vy: 70, startAngle: 225, endAngle: 360, radius: 8, class: "unknown" }
            ],
            labels: [
                { text: "65°", x: 50, y: 28, class: "known-label" },
                { text: "3̂", x: 48, y: 42, class: "unknown-label", id: "lbl-angle3" },
                { text: "4̂", x: 35, y: 42, class: "unknown-label", id: "lbl-angle4" },
                { text: "1̂", x: 62, y: 42, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 75, y: 42, class: "unknown-label", id: "lbl-angle2" },
                { text: "70°", x: 37, y: 63, class: "known-label" },
                { text: "6̂", x: 18, y: 63, class: "unknown-label", id: "lbl-angle6" },
                { text: "45°", x: 95, y: 63, class: "known-label" },
                { text: "5̂", x: 111, y: 63, class: "unknown-label", id: "lbl-angle5" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นตรงแนวนอนที่ขนานกันสองเส้น และด้านซ้าย-ด้านขวาของสามเหลี่ยมทำหน้าที่เป็นเส้นตัดสองด้าน โดยมีมุมยอดของสามเหลี่ยมด้านบนคือ 65°</div>",
                highlight: ["line-top", "line-bottom", "line-left", "line-right"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาทางด้านซ้าย (เส้นตัดซ้าย): มุม 3̂ และมุม 70° ด้านล่าง เป็นมุมภายในร่วมแนวตั้ง จึงต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-left", "arc-70", "arc-angle3", "lbl-angle3"],
                math: "จะได้ มุม 3̂ = 180° - 70° = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> หามุม 4̂ และ 6̂: สังเกตว่ามุม 4̂ อยู่ข้างมุม 3̂ บนเส้นตรง จึงรวมกันได้ 180° (หรือสมนัยกับ 70°), และมุม 6̂ อยู่ประชิด 70° ด้านล่าง</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-left", "arc-angle3", "arc-angle4", "arc-70", "arc-angle6", "lbl-angle4", "lbl-angle6"],
                math: "มุม 4̂ = 70°, มุม 6̂ = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> พิจารณาทางด้านขวา (เส้นตัดขวา): มุม 1̂ และมุม 45° ที่ฐานขวาเป็นมุมภายในร่วมที่รวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-right", "arc-45", "arc-angle1", "lbl-angle1"],
                math: "จะได้ มุม 1̂ = 180° - 45° = 135°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> หามุม 2̂ และ 5̂: มุม 2̂ อยู่ประชิด 1̂ บนเส้นขนาน (หรือแย้งสลับกับ 45°), และมุม 5̂ อยู่ประชิด 45° ที่ฐานขวา</div><div class='step-theorem-tag'>ทฤษฎี: มุมบนเส้นตรง (Straight Line Angles)</div>",
                highlight: ["line-top", "line-bottom", "line-right", "arc-angle1", "arc-angle2", "arc-45", "arc-angle5", "lbl-angle2", "lbl-angle5"],
                math: "มุม 2̂ = 45°, มุม 5̂ = 135°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปค่าของทั้ง 6 มุมที่หามาได้ทั้งหมด</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "arc-angle4", "arc-angle5", "arc-angle6", "lbl-angle1", "lbl-angle2", "lbl-angle3", "lbl-angle4", "lbl-angle5", "lbl-angle6"],
                math: "คำตอบ: 1̂=135°, 2̂=45°, 3̂=110°, 4̂=70°, 5̂=135°, 6̂=110°"
            }
        ]
    },
    {
        id: 8,
        title: "โจทย์ข้อ 8: สามเหลี่ยมขนานคู่ใน",
        description: "สามเหลี่ยมที่มีเส้นขนานแนวนอนขวางกลาง และมีเส้นเฉียงคู่ขนานภายใน",
        hint: "หาค่า angle1 และ angle4 จากคู่เส้นนอนขนานขวา จากนั้นหา angle3 และ angle5 จากความสัมพันธ์ของคู่เส้นเฉียงคู่ขนานที่มีทิศทางเดียวกับขอบซ้าย",
        answers: { angle1: 110, angle2: 120, angle3: 70, angle4: 70, angle5: 110 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-base", x1: 25, y1: 80, x2: 87.5, y2: 80, class: "parallel", arrows: "double" },
                { id: "line-mid", x1: 37.5, y1: 48, x2: 68.75, y2: 48, class: "parallel", arrows: "double" },
                { id: "line-left-boundary", x1: 25, y1: 80, x2: 50, y2: 15, class: "parallel", arrows: "single" },
                { id: "line-right-boundary", x1: 87.5, y1: 80, x2: 50, y2: 15, class: "geo-line" },
                { id: "line-inner-oblique", x1: 60, y1: 80, x2: 72.5, y2: 48, class: "parallel", arrows: "single" }
            ],
            arcs: [
                { id: "arc-50", vx: 50, vy: 15, startAngle: 60, endAngle: 111, radius: 10, class: "known" },
                { id: "arc-angle4", vx: 37.5, vy: 48, startAngle: 291, endAngle: 360, radius: 8, class: "unknown" },
                { id: "arc-angle1", vx: 37.5, vy: 48, startAngle: 0, endAngle: 111, radius: 8, class: "unknown" },
                { id: "arc-angle2", vx: 68.75, vy: 48, startAngle: 120, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-70", vx: 25, vy: 80, startAngle: 291, endAngle: 360, radius: 8, class: "known" },
                { id: "arc-60", vx: 87.5, vy: 80, startAngle: 180, endAngle: 240, radius: 8, class: "known" },
                { id: "arc-angle3", vx: 60, vy: 80, startAngle: 291, endAngle: 360, radius: 8, class: "unknown" },
                { id: "arc-angle5", vx: 60, vy: 80, startAngle: 180, endAngle: 291, radius: 8, class: "unknown" }
            ],
            labels: [
                { text: "50°", x: 50, y: 28, class: "known-label" },
                { text: "4̂", x: 44, y: 43, class: "unknown-label", id: "lbl-angle4" },
                { text: "1̂", x: 44, y: 53, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 62, y: 53, class: "unknown-label", id: "lbl-angle2" },
                { text: "70°", x: 32, y: 73, class: "known-label" },
                { text: "60°", x: 78, y: 73, class: "known-label" },
                { text: "3̂", x: 68, y: 73, class: "unknown-label", id: "lbl-angle3" },
                { text: "5̂", x: 52, y: 73, class: "unknown-label", id: "lbl-angle5" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตคู่เส้นขนานแนวนอน (ฐานสามเหลี่ยมและขวางกลาง ลูกศรคู่) และคู่เส้นเฉียงที่ขนานกันชี้ขึ้นขวา (ด้านซ้ายสามเหลี่ยมและเฉียงในสั้น ลูกศรเดี่ยว)</div>",
                highlight: ["line-base", "line-mid", "line-left-boundary", "line-inner-oblique"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาคู่เส้นขนานแนวนอน (ลูกศรคู่) ใช้เส้นเฉียงซ้ายเป็นเส้นตัด: มุม 1̂ และมุม 70° เป็นมุมภายในร่วมกันที่อยู่บนฝั่งขวาของเส้นตัด จึงรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-base", "line-mid", "line-left-boundary", "arc-70", "arc-angle1", "lbl-angle1"],
                math: "จะได้ มุม 1̂ = 180° - 70° = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> หามุม 4̂: เป็นมุมตรงข้ามหรือมุมประชิดเส้นตรงกับ 1̂ บนเส้นขนาน (หรือสมนัยกับมุม 70° ด้านล่างซ้าย)</div><div class='step-theorem-tag'>ทฤษฎี: มุมสมนัยบนเส้นขนาน (Corresponding Angles)</div>",
                highlight: ["line-mid", "line-left-boundary", "arc-70", "arc-angle4", "lbl-angle4"],
                math: "มุม 4̂ = 70°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> พิจารณาคู่เส้นขนานแนวนอนฝั่งขวา ใช้ขอบขวาของสามเหลี่ยมเป็นเส้นตัด: มุม 2̂ และมุม 60° ที่ฐานเป็นมุมภายในร่วมกันที่ต้องรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-base", "line-mid", "line-right-boundary", "arc-60", "arc-angle2", "lbl-angle2"],
                math: "จะได้ มุม 2̂ = 180° - 60° = 120°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> พิจารณาคู่เส้นขนานเฉียงชี้ขึ้นขวา (ลูกศรเดี่ยว) โดยมีฐานแนวนอนด้านล่างเป็นเส้นตัด: จะได้มุม 3̂ เท่ากับมุม 70° เพราะเป็นมุมสมนัยที่อยู่ในตำแหน่งเดียวกัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมสมนัยบนเส้นขนาน (Corresponding Angles)</div>",
                highlight: ["line-left-boundary", "line-inner-oblique", "line-base", "arc-70", "arc-angle3", "lbl-angle3"],
                math: "ดังนั้น มุม 3̂ = 70°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 6:</strong> หามุม 5̂: เป็นมุมประชิดบนเส้นตรงฐานร่วมกับมุม 3̂ จึงรวมกันได้ 180 องศา (หรือคิดจากมุมภายในร่วมของเส้นเฉียงขนานกัน)</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-left-boundary", "line-inner-oblique", "line-base", "arc-70", "arc-angle5", "lbl-angle5"],
                math: "มุม 5̂ = 180° - 70° = 110°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> เราเฉลยหาคำตอบของโจทย์ข้อ 8 ได้ครบถ้วนทุกมุมแล้ว</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "arc-angle4", "arc-angle5", "lbl-angle1", "lbl-angle2", "lbl-angle3", "lbl-angle4", "lbl-angle5"],
                math: "คำตอบ: 1̂=110°, 2̂=120°, 3̂=70°, 4̂=70°, 5̂=110°"
            }
        ]
    },
    {
        id: 9,
        title: "โจทย์ข้อ 9: เส้นขนานสามชั้นและมุมภายใน",
        description: "เส้นตรงขนานแนวนอนสามชั้น ถูกตัดด้วยเส้นเฉียงหนึ่งเส้น หาค่ามุม 1̂ ถึง 6̂",
        hint: "ใช้คุณสมบัติมุมสมนัยและมุมแย้งในการไล่หาค่าของมุมต่างๆ จากมุม 55° ที่ฐานด้านล่างขวา",
        answers: { angle1: 55, angle2: 125, angle3: 55, angle4: 125, angle5: 55, angle6: 125 },
        viewBox: "0 0 120 100",
        elements: {
            lines: [
                { id: "line-top", x1: 15, y1: 25, x2: 105, y2: 25, class: "parallel", arrows: "single" },
                { id: "line-mid", x1: 15, y1: 55, x2: 105, y2: 55, class: "parallel", arrows: "single" },
                { id: "line-bottom", x1: 15, y1: 85, x2: 105, y2: 85, class: "parallel", arrows: "single" },
                { id: "line-trans", x1: 35, y1: 95, x2: 75, y2: 15, class: "transversal" }
            ],
            arcs: [
                { id: "arc-55", vx: 40, vy: 85, startAngle: 296.6, endAngle: 360, radius: 8, class: "known" },
                { id: "arc-angle6", vx: 55, vy: 55, startAngle: 180, endAngle: 296.6, radius: 8, class: "unknown" },
                { id: "arc-angle5", vx: 55, vy: 55, startAngle: 296.6, endAngle: 360, radius: 8, class: "unknown" },
                { id: "arc-angle1", vx: 55, vy: 55, startAngle: 116.6, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-angle2", vx: 55, vy: 55, startAngle: 0, endAngle: 116.6, radius: 8, class: "unknown" },
                { id: "arc-angle3", vx: 70, vy: 25, startAngle: 116.6, endAngle: 180, radius: 8, class: "unknown" },
                { id: "arc-angle4", vx: 70, vy: 25, startAngle: 0, endAngle: 116.6, radius: 8, class: "unknown" }
            ],
            labels: [
                { text: "55°", x: 48, y: 78, class: "known-label" },
                { text: "6̂", x: 48, y: 47, class: "unknown-label", id: "lbl-angle6" },
                { text: "5̂", x: 62, y: 47, class: "unknown-label", id: "lbl-angle5" },
                { text: "1̂", x: 48, y: 63, class: "unknown-label", id: "lbl-angle1" },
                { text: "2̂", x: 62, y: 63, class: "unknown-label", id: "lbl-angle2" },
                { text: "3̂", x: 63, y: 33, class: "unknown-label", id: "lbl-angle3" },
                { text: "4̂", x: 77, y: 33, class: "unknown-label", id: "lbl-angle4" }
            ]
        },
        steps: [
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 1:</strong> สังเกตเส้นขนานสามชั้นแนวนอน (บน กลาง ล่าง) ที่ขนานกันทั้งหมดตัดด้วยเส้นตรงเส้นเดียวกัน</div>",
                highlight: ["line-top", "line-mid", "line-bottom", "line-trans"]
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 2:</strong> พิจารณาจุดตัดชั้นกลางสัมพัทธ์กับชั้นล่างสุด: มุม 5̂ เป็นมุมสมนัยกับมุม 55° ที่ฐานด้านล่างขวา จึงมีขนาดเท่ากัน</div><div class='step-theorem-tag'>ทฤษฎี: มุมสมนัยบนเส้นขนาน (Corresponding Angles)</div>",
                highlight: ["line-mid", "line-bottom", "line-trans", "arc-55", "arc-angle5", "lbl-angle5"],
                math: "ดังนั้น มุม 5̂ = 55°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 3:</strong> หามุม 6̂, 1̂ และ 2̂: ใช้กฎมุมบนเส้นตรงเดียวกัน จะได้มุม 6̂ = 180° - 55° = 125°, มุมตรงข้าม 1̂ = 5̂ = 55° และ 2̂ = 6̂ = 125°</div><div class='step-theorem-tag'>ทฤษฎี: มุมตรงข้าม (Opposite Angles)</div>",
                highlight: ["line-mid", "arc-angle5", "arc-angle6", "arc-angle1", "arc-angle2", "lbl-angle6", "lbl-angle1", "lbl-angle2"],
                math: "จะได้ 6̂ = 125°, 1̂ = 55°, 2̂ = 125°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 4:</strong> พิจารณาจุดตัดชั้นบนสุดสัมพัทธ์กับชั้นกลาง: มุม 4̂ และมุม 5̂ (55°) เป็นมุมภายในร่วมบนข้างเดียวกัน จึงรวมกันได้ 180 องศา</div><div class='step-theorem-tag'>ทฤษฎี: มุมภายในร่วมกัน (Co-interior Angles)</div>",
                highlight: ["line-top", "line-mid", "line-trans", "arc-angle5", "arc-angle4", "lbl-angle4"],
                math: "จะได้ มุม 4̂ = 180° - 55° = 125°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนที่ 5:</strong> หามุม 3̂: อยู่เคียงข้างมุม 4̂ บนเส้นตรง หรือใช้ทฤษฎีมุมแย้งภายในสลับฝั่งกันกับมุม 5̂ (55°) ก็ได้</div><div class='step-theorem-tag'>ทฤษฎี: มุมแย้ง (Alternate Angles)</div>",
                highlight: ["line-top", "line-trans", "arc-angle4", "arc-angle3", "lbl-angle3"],
                math: "ดังนั้น มุม 3̂ = 55°"
            },
            {
                text: "<div class='step-highlight-box'><strong>ขั้นตอนสุดท้าย:</strong> สรุปผลลัพธ์คำตอบมุมทั้งหมดของโจทย์ข้อ 9</div>",
                highlight: ["arc-angle1", "arc-angle2", "arc-angle3", "arc-angle4", "arc-angle5", "arc-angle6", "lbl-angle1", "lbl-angle2", "lbl-angle3", "lbl-angle4", "lbl-angle5", "lbl-angle6"],
                math: "คำตอบ: 1̂=55°, 2̂=125°, 3̂=55°, 4̂=125°, 5̂=55°, 6̂=125°"
            }
        ]
    }
];

// 3. STATE VARIABLES
let currentWorksheet = 1; // 1 or 2
let currentProblemIndex = 0;
let currentStepIndex = 0;
let currentMode = 'learn'; // 'learn' or 'practice'

// Separate progress arrays for Worksheet 1 and Worksheet 2
let solvedProblems1 = new Array(WORKSHEET_1.length).fill(false);
let solvedProblems2 = new Array(WORKSHEET_2.length).fill(false);

let score1 = 0;
let score2 = 0;

// Helper getters/setters based on current active worksheet
function getProblemsData() {
    return currentWorksheet === 1 ? WORKSHEET_1 : WORKSHEET_2;
}

function getSolvedProblems() {
    return currentWorksheet === 1 ? solvedProblems1 : solvedProblems2;
}

function getScore() {
    return currentWorksheet === 1 ? score1 : score2;
}

function setScore(val) {
    if (currentWorksheet === 1) score1 = val;
    else score2 = val;
}

// 4. SEEDING THE WEB PAGE INTERACTION
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    generateCheatSheetDemos();
});

function initApp() {
    // Add Worksheet selector listeners
    const wsTabs = document.querySelectorAll('#worksheet-selector-tabs .ws-tab');
    wsTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const wsNum = parseInt(e.currentTarget.getAttribute('data-worksheet'), 10);
            selectWorksheet(wsNum);
        });
    });

    // Event Listeners for controls
    document.getElementById('prev-step-btn').addEventListener('click', prevStep);
    document.getElementById('next-step-btn').addEventListener('click', nextStep);
    document.getElementById('mode-learn-btn').addEventListener('click', () => switchMode('learn'));
    document.getElementById('mode-practice-btn').addEventListener('click', () => switchMode('practice'));
    document.getElementById('submit-answer-btn').addEventListener('click', checkAnswer);
    document.getElementById('show-hint-btn').addEventListener('click', showHint);
    document.getElementById('reset-view-btn').addEventListener('click', resetHighlights);
    document.getElementById('close-celebration-btn').addEventListener('click', closeCelebration);
    
    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });

    // Load initial worksheet layout
    loadWorksheetLayout();
}

function selectWorksheet(wsNum) {
    if (currentWorksheet === wsNum) return;
    currentWorksheet = wsNum;

    // Toggle active classes on worksheet tabs
    const wsTabs = document.querySelectorAll('#worksheet-selector-tabs .ws-tab');
    wsTabs.forEach(tab => {
        const tabNum = parseInt(tab.getAttribute('data-worksheet'), 10);
        tab.classList.toggle('active', tabNum === wsNum);
    });

    // Reset problem indexes
    currentProblemIndex = 0;
    currentStepIndex = 0;

    // Update scoreboard targets
    document.getElementById('total-score-display').innerText = getProblemsData().length;
    
    loadWorksheetLayout();
}

function loadWorksheetLayout() {
    const tabsContainer = document.getElementById('problem-tabs');
    tabsContainer.innerHTML = '';
    
    const probs = getProblemsData();
    const solved = getSolvedProblems();

    probs.forEach((prob, idx) => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${idx === 0 ? 'active' : ''} ${solved[idx] ? 'solved' : ''}`;
        btn.innerHTML = `<i class="fa-solid fa-circle-dot"></i><span>ข้อ ${prob.id}</span>`;
        btn.addEventListener('click', () => selectProblem(idx));
        tabsContainer.appendChild(btn);
    });

    updateScore();
    renderProblem(currentProblemIndex);
}

// 5. RENDER CURRENT PROBLEM
function renderProblem(index) {
    currentProblemIndex = index;
    currentStepIndex = 0;
    
    // Update active tab styling
    const tabs = document.querySelectorAll('.problem-tabs .tab-btn');
    const solved = getSolvedProblems();
    tabs.forEach((tab, idx) => {
        tab.classList.toggle('active', idx === index);
        tab.classList.toggle('solved', solved[idx]);
    });

    const prob = getProblemsData()[index];
    
    // Update title
    document.getElementById('canvas-problem-title').innerText = `โจทย์ข้อ ${prob.id}`;
    
    // Draw SVG
    drawGeometrySVG(prob);
    
    // Setup Console based on current mode
    if (currentMode === 'learn') {
        setupLearnMode();
    } else {
        setupPracticeMode();
    }
}

// Draw the main SVG dynamically
function drawGeometrySVG(prob) {
    const container = document.getElementById('svg-container');
    container.innerHTML = '';

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", prob.viewBox);
    svg.setAttribute("id", "main-svg");

    // Add marker definitions for arrows
    const defs = document.createElementNS(svgNS, "defs");
    defs.innerHTML = `
        <!-- Single arrow marker -->
        <marker id="arrow-single" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 2 2 L 7 5 L 2 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-marker"/>
        </marker>
        <!-- Double arrow marker -->
        <marker id="arrow-double" viewBox="0 0 12 10" refX="6" refY="5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 2 L 5 5 L 1 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-marker double"/>
            <path d="M 5 2 L 9 5 L 5 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-marker double"/>
        </marker>
    `;
    svg.appendChild(defs);

    // Draw background grid lines for visual styling (futuristic blueprint look)
    const gridG = document.createElementNS(svgNS, "g");
    gridG.setAttribute("class", "svg-grid-group");
    
    // Extract height from viewBox
    const vbParts = prob.viewBox.split(" ");
    const vbHeight = vbParts.length === 4 ? parseInt(vbParts[3], 10) : 100;
    
    for (let i = 10; i < 120; i += 10) {
        const lineH = document.createElementNS(svgNS, "line");
        lineH.setAttribute("x1", "0");
        lineH.setAttribute("y1", i);
        lineH.setAttribute("x2", "120");
        lineH.setAttribute("y2", i);
        lineH.setAttribute("class", "svg-bg-grid");
        gridG.appendChild(lineH);

        const lineV = document.createElementNS(svgNS, "line");
        lineV.setAttribute("x1", i);
        lineV.setAttribute("y1", "0");
        lineV.setAttribute("x2", i);
        lineV.setAttribute("y2", vbHeight);
        lineV.setAttribute("class", "svg-bg-grid");
        gridG.appendChild(lineV);
    }
    svg.appendChild(gridG);

    // 1. Draw Lines
    prob.elements.lines.forEach(line => {
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("id", line.id);
        
        const mx = (line.x1 + line.x2) / 2;
        const my = (line.y1 + line.y2) / 2;
        
        path.setAttribute("d", `M ${line.x1} ${line.y1} L ${mx} ${my} L ${line.x2} ${line.y2}`);
        path.setAttribute("class", `geo-line ${line.class || ''}`);
        
        if (line.arrows === 'single') {
            const arrowHead = document.createElementNS(svgNS, "path");
            const angle = Math.atan2(line.y2 - line.y1, line.x2 - line.x1) * 180 / Math.PI;
            arrowHead.setAttribute("d", "M -3.5 -3.5 L 2.5 0 L -3.5 3.5");
            arrowHead.setAttribute("fill", "none");
            arrowHead.setAttribute("stroke", "currentColor");
            arrowHead.setAttribute("stroke-width", "1.6");
            arrowHead.setAttribute("stroke-linecap", "round");
            arrowHead.setAttribute("stroke-linejoin", "round");
            arrowHead.setAttribute("transform", `translate(${mx}, ${my}) rotate(${angle})`);
            arrowHead.setAttribute("class", "svg-arrow-marker");
            
            svg.appendChild(arrowHead);
            
            path.addEventListener('mouseenter', () => arrowHead.classList.add('highlight'));
            path.addEventListener('mouseleave', () => arrowHead.classList.remove('highlight'));
        } else if (line.arrows === 'double') {
            const angle = Math.atan2(line.y2 - line.y1, line.x2 - line.x1) * 180 / Math.PI;
            const doubleArrow = document.createElementNS(svgNS, "g");
            doubleArrow.setAttribute("transform", `translate(${mx}, ${my}) rotate(${angle})`);
            doubleArrow.innerHTML = `
                <path d="M -5.5 -3.5 L 0.5 0 L -5.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-marker"/>
                <path d="M -0.5 -3.5 L 5.5 0 L -0.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-marker"/>
            `;
            svg.appendChild(doubleArrow);
        }
        
        svg.appendChild(path);
    });

    // 2. Draw Arcs for angles
    prob.elements.arcs.forEach(arc => {
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("id", arc.id);
        path.setAttribute("d", getArcPathString(arc.vx, arc.vy, arc.startAngle, arc.endAngle, arc.radius));
        path.setAttribute("class", `angle-arc ${arc.class}`);
        svg.appendChild(path);
    });

    // 3. Draw Labels (Texts)
    prob.elements.labels.forEach(label => {
        const text = document.createElementNS(svgNS, "text");
        if (label.id) text.setAttribute("id", label.id);
        text.setAttribute("x", label.x);
        text.setAttribute("y", label.y);
        text.setAttribute("class", `svg-label ${label.class}`);
        text.textContent = label.text;
        svg.appendChild(text);
    });

    container.appendChild(svg);
}

// Math helper to generate SVG arc path
function getArcPathString(vx, vy, startAngleDeg, endAngleDeg, radius) {
    const startRad = startAngleDeg * Math.PI / 180;
    const endRad = endAngleDeg * Math.PI / 180;
    const sx = vx + radius * Math.cos(startRad);
    const sy = vy + radius * Math.sin(startRad);
    const ex = vx + radius * Math.cos(endRad);
    const ey = vy + radius * Math.sin(endRad);
    
    let diff = endAngleDeg - startAngleDeg;
    if (diff < 0) diff += 360;
    const largeArc = diff > 180 ? 1 : 0;
    const sweep = 1; // clockwise
    
    return `M ${sx} ${sy} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${ex} ${ey}`;
}

// 6. SELECTION & SWITCH MODES
function selectProblem(index) {
    renderProblem(index);
}

function switchMode(mode) {
    if (currentMode === mode) return;
    currentMode = mode;
    
    // Switch tabs active style
    document.getElementById('mode-learn-btn').classList.toggle('active', mode === 'learn');
    document.getElementById('mode-practice-btn').classList.toggle('active', mode === 'practice');
    
    // Switch panels visibility
    document.getElementById('learn-console').style.display = mode === 'learn' ? 'flex' : 'none';
    document.getElementById('practice-console').style.display = mode === 'practice' ? 'flex' : 'none';

    renderProblem(currentProblemIndex);
}

// 7. LEARN MODE CONTROLLER
function setupLearnMode() {
    const prob = getProblemsData()[currentProblemIndex];
    currentStepIndex = 0;
    updateLearnStep();
}

function updateLearnStep() {
    const prob = getProblemsData()[currentProblemIndex];
    const step = prob.steps[currentStepIndex];
    
    // Reset all highlights first
    resetHighlights();
    
    // Inject step text
    const textContainer = document.getElementById('step-text-container');
    let content = step.text;
    if (step.math) {
        content += `<div class='step-math-display' style='font-family: var(--font-math); font-size: 1.3rem; font-weight: 700; margin-top: 1rem; color: var(--accent-cyan); text-align: center; border: 1px dashed rgba(6, 182, 212, 0.2); padding: 0.5rem; border-radius: 8px;'>${step.math}</div>`;
    }
    textContainer.innerHTML = content;
    
    // Apply highlights to SVG elements
    if (step.highlight) {
        step.highlight.forEach((id, index) => {
            const el = document.getElementById(id);
            if (el) {
                // Determine highlight style (Teal or Purple)
                if (id.startsWith('line-ab') || id.startsWith('line-top') || id.startsWith('line-seg1') || id.startsWith('line-left') || id.startsWith('line-base')) {
                    el.classList.add('highlight');
                } else if (id.startsWith('line-dc') || id.startsWith('line-bottom') || id.startsWith('line-seg3') || id.startsWith('line-inner') || id.startsWith('line-mid')) {
                    el.classList.add('highlight');
                } else {
                    el.classList.add(index % 2 === 0 ? 'highlight' : 'highlight-alt');
                }
                
                // For angle arcs
                if (el.tagName === 'path' && el.classList.contains('angle-arc')) {
                    el.classList.add(id.includes('angle') ? 'highlight-alt' : 'highlight');
                }
                
                // For labels
                if (el.tagName === 'text') {
                    el.classList.add(id.includes('angle') ? 'highlight-alt' : 'highlight');
                }
            }
        });
    }

    // Update buttons
    document.getElementById('prev-step-btn').disabled = (currentStepIndex === 0);
    const isLast = (currentStepIndex === prob.steps.length - 1);
    const nextBtn = document.getElementById('next-step-btn');
    if (isLast) {
        nextBtn.innerHTML = `เสร็จสิ้นบทเรียน <i class="fa-solid fa-flag-checkered"></i>`;
        nextBtn.classList.remove('primary-btn');
        nextBtn.classList.add('success-btn');
    } else {
        nextBtn.innerHTML = `ขั้นตอนถัดไป <i class="fa-solid fa-chevron-right"></i>`;
        nextBtn.classList.remove('success-btn');
        nextBtn.classList.add('primary-btn');
    }

    // Update progress bar & text indicator
    const percent = ((currentStepIndex + 1) / prob.steps.length) * 100;
    document.getElementById('step-progress-fill').style.width = `${percent}%`;
    document.getElementById('step-indicator').innerText = `ขั้นตอนที่ ${currentStepIndex + 1} / ${prob.steps.length}`;
}

function nextStep() {
    const prob = getProblemsData()[currentProblemIndex];
    if (currentStepIndex < prob.steps.length - 1) {
        currentStepIndex++;
        updateLearnStep();
    } else {
        // Complete learn mode, suggest switching to practice
        switchMode('practice');
    }
}

function prevStep() {
    if (currentStepIndex > 0) {
        currentStepIndex--;
        updateLearnStep();
    }
}

function resetHighlights() {
    const svg = document.getElementById('main-svg');
    if (!svg) return;
    
    const lines = svg.querySelectorAll('.geo-line');
    lines.forEach(l => l.classList.remove('highlight', 'highlight-alt'));
    
    const arcs = svg.querySelectorAll('.angle-arc');
    arcs.forEach(a => a.classList.remove('highlight', 'highlight-alt'));
    
    const labels = svg.querySelectorAll('.svg-label');
    labels.forEach(l => l.classList.remove('highlight', 'highlight-alt'));
}

// 8. PRACTICE MODE CONTROLLER
function setupPracticeMode() {
    const prob = getProblemsData()[currentProblemIndex];
    const form = document.getElementById('practice-form');
    form.innerHTML = '';
    
    // Hide feedback card
    const feedback = document.getElementById('practice-feedback');
    feedback.className = "feedback-card hidden";
    
    // Create input fields dynamically based on answers
    Object.keys(prob.answers).forEach(angleId => {
        let displayName = "";
        if (angleId === 'angle1') displayName = "1̂";
        else if (angleId === 'angle2') displayName = "2̂";
        else if (angleId === 'angle3') displayName = "3̂";
        else if (angleId === 'angle4') displayName = "4̂";
        else if (angleId === 'angle5') displayName = "5̂";
        else if (angleId === 'angle6') displayName = "6̂";
        else if (angleId === 'angle2_plus_3') displayName = "2̂ + 3̂";
        
        const wrapper = document.createElement('div');
        wrapper.className = "angle-input-wrapper";
        wrapper.innerHTML = `
            <label class="angle-input-label">${displayName} =</label>
            <input type="number" id="input-${angleId}" placeholder="?" min="0" max="360" required autocomplete="off">
            <span class="angle-unit">องศา (°)</span>
        `;
        
        // Highlight corresponding angle in SVG when input is focused!
        const input = wrapper.querySelector('input');
        input.addEventListener('focus', () => {
            resetHighlights();
            
            const arcId = angleId === 'angle2_plus_3' ? 'arc-2' : `arc-${angleId.replace('angle', 'angle')}`;
            const labelId = angleId === 'angle2_plus_3' ? 'lbl-angle2' : `lbl-${angleId}`;
            
            const arcEl = document.getElementById(arcId);
            if (arcEl) arcEl.classList.add('highlight-alt');
            
            const labelEl = document.getElementById(labelId);
            if (labelEl) labelEl.classList.add('highlight-alt');
            
            if (angleId === 'angle2_plus_3') {
                const arc3 = document.getElementById('arc-3');
                if (arc3) arc3.classList.add('highlight-alt');
                const lbl3 = document.getElementById('lbl-angle3');
                if (lbl3) lbl3.classList.add('highlight-alt');
            }
        });
        
        input.addEventListener('blur', resetHighlights);
        form.appendChild(wrapper);
    });
}

function checkAnswer() {
    const prob = getProblemsData()[currentProblemIndex];
    let allCorrect = true;
    const userAnswers = {};
    
    // Gather inputs
    Object.keys(prob.answers).forEach(angleId => {
        const inputEl = document.getElementById(`input-${angleId}`);
        const val = parseInt(inputEl.value, 10);
        userAnswers[angleId] = val;
        
        // Highlight wrong fields
        const wrapper = inputEl.parentElement;
        if (val === prob.answers[angleId]) {
            wrapper.style.borderColor = "var(--success)";
        } else {
            wrapper.style.borderColor = "var(--error)";
            allCorrect = false;
        }
    });
    
    const feedback = document.getElementById('practice-feedback');
    feedback.className = "feedback-card";
    
    if (allCorrect) {
        feedback.classList.add('success-feedback');
        feedback.innerHTML = `
            <i class="fa-solid fa-circle-check feedback-icon" style="font-size: 1.2rem;"></i>
            <div class="feedback-msg"><strong>ถูกต้องทั้งหมด!</strong> เก่งมาก คุณสามารถคำนวณหามุมเส้นขนานได้ถูกต้องครบถ้วน</div>
        `;
        
        const solved = getSolvedProblems();
        if (!solved[currentProblemIndex]) {
            solved[currentProblemIndex] = true;
            setScore(getScore() + 1);
            updateScore();
            // Mark tab solved
            const tabs = document.querySelectorAll('.problem-tabs .tab-btn');
            tabs[currentProblemIndex].classList.add('solved');
        }
        
        // Trigger trophy celebration
        triggerCelebration();
    } else {
        feedback.classList.add('error-feedback');
        feedback.innerHTML = `
            <i class="fa-solid fa-triangle-exclamation feedback-icon" style="font-size: 1.2rem;"></i>
            <div class="feedback-msg"><strong>ยังไม่ถูกต้อง:</strong> ตรวจสอบคำนวณและมุมที่กรอกสีแดงอีกครั้ง หรือกดปุ่ม <strong>'ขอคำใบ้'</strong> เพื่อศึกษาทฤษฎีบทเพิ่มเติม</div>
        `;
    }
}

function showHint() {
    const prob = getProblemsData()[currentProblemIndex];
    const feedback = document.getElementById('practice-feedback');
    feedback.className = "feedback-card hint-feedback";
    feedback.innerHTML = `
        <i class="fa-solid fa-lightbulb feedback-icon" style="font-size: 1.2rem;"></i>
        <div class="feedback-msg"><strong>คำใบ้:</strong> ${prob.hint}</div>
    `;
}

function updateScore() {
    document.getElementById('score-display').innerText = getScore();
    document.getElementById('total-score-display').innerText = getProblemsData().length;
}

// 9. TROPHY CELEBRATION EFFECT (Confetti & Trophy)
function triggerCelebration() {
    const overlay = document.getElementById('celebration-overlay');
    overlay.classList.add('active');
    
    const container = overlay.querySelector('.confetti-container');
    container.innerHTML = '';
    
    const colors = ['#f43f5e', '#a855f7', '#6366f1', '#06b6d4', '#10b981', '#ffd700'];
    
    for (let i = 0; i < 60; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = `${Math.random() * 2}s`;
        piece.style.animationDuration = `${2 + Math.random() * 3}s`;
        piece.style.width = `${6 + Math.random() * 8}px`;
        piece.style.height = piece.style.width;
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
        container.appendChild(piece);
    }
}

function closeCelebration() {
    const overlay = document.getElementById('celebration-overlay');
    overlay.classList.remove('active');
    
    const solved = getSolvedProblems();
    const len = getProblemsData().length;
    
    // Auto-advance to next unsolved problem if exists
    let nextUnsolved = -1;
    for (let i = 0; i < len; i++) {
        const checkIdx = (currentProblemIndex + 1 + i) % len;
        if (!solved[checkIdx]) {
            nextUnsolved = checkIdx;
            break;
        }
    }
    
    if (nextUnsolved !== -1) {
        selectProblem(nextUnsolved);
    }
}

// 10. CHEAT SHEET DEMO SVGS DRAWING & ANIMATIONS
function generateCheatSheetDemos() {
    // 1. Alternate Angle (Z Shape)
    const alternateHolder = document.getElementById('mini-alternate');
    alternateHolder.innerHTML = `
        <svg viewBox="0 0 100 60">
            <line x1="15" y1="15" x2="85" y2="15" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="15" y1="45" x2="85" y2="45" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="30" y1="45" x2="70" y2="15" stroke="var(--accent-purple)" stroke-width="2.5" stroke-linecap="round"/>
            <!-- Arrows -->
            <path d="M 45 11.5 L 50 15 L 45 18.5" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M 50 41.5 L 55 45 L 50 48.5" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-linecap="round"/>
            <!-- Angles -->
            <path d="M 60 15 A 10 10 0 0 1 50 22.5" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5" class="cheat-angle"/>
            <path d="M 40 37.5 A 10 10 0 0 1 50 45" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5" class="cheat-angle"/>
            <text x="63" y="24" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">a</text>
            <text x="37" y="38" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">a</text>
        </svg>
    `;

    // 2. Corresponding Angle (F Shape)
    const correspondingHolder = document.getElementById('mini-corresponding');
    correspondingHolder.innerHTML = `
        <svg viewBox="0 0 100 60">
            <line x1="15" y1="15" x2="85" y2="15" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="15" y1="40" x2="85" y2="40" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="35" y1="5" x2="65" y2="55" stroke="var(--accent-purple)" stroke-width="2.5" stroke-linecap="round"/>
            <!-- Arrows -->
            <path d="M 60 11.5 L 65 15 L 60 18.5" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M 60 36.5 L 65 40 L 60 43.5" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-linecap="round"/>
            <!-- Angles -->
            <path d="M 51 15 A 10 10 0 0 1 47 25" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5"/>
            <path d="M 62 40 A 10 10 0 0 1 58 50" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5"/>
            <text x="56" y="24" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">b</text>
            <text x="67" y="49" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">b</text>
        </svg>
    `;

    // 3. Co-interior (C Shape)
    const interiorHolder = document.getElementById('mini-interior');
    interiorHolder.innerHTML = `
        <svg viewBox="0 0 100 60">
            <line x1="15" y1="15" x2="85" y2="15" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="15" y1="45" x2="85" y2="45" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="30" y1="5" x2="55" y2="55" stroke="var(--accent-purple)" stroke-width="2.5" stroke-linecap="round"/>
            <!-- Angles -->
            <path d="M 35 15 A 10 10 0 0 1 40 25" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5"/>
            <path d="M 50 35 A 10 10 0 0 1 50 45" fill="rgba(6, 182, 212, 0.2)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
            <text x="42" y="21" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">x</text>
            <text x="43" y="38" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">y</text>
            <text x="75" y="32" fill="var(--accent-teal)" font-size="8" font-family="var(--font-math)" font-weight="700">x+y=180°</text>
        </svg>
    `;

    // 4. Opposite / Straight Line (X Shape)
    const oppositeHolder = document.getElementById('mini-opposite');
    oppositeHolder.innerHTML = `
        <svg viewBox="0 0 100 60">
            <line x1="15" y1="30" x2="85" y2="30" stroke="var(--accent-cyan)" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="30" y1="10" x2="70" y2="50" stroke="var(--accent-purple)" stroke-width="2.5" stroke-linecap="round"/>
            <!-- Angles -->
            <path d="M 60 30 A 10 10 0 0 1 50 40" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5"/>
            <path d="M 40 30 A 10 10 0 0 1 50 20" fill="rgba(168, 85, 247, 0.2)" stroke="var(--accent-purple)" stroke-width="1.5"/>
            <text x="60" y="38" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">m</text>
            <text x="37" y="24" fill="var(--text-primary)" font-size="8" font-family="var(--font-math)">m</text>
            
            <path d="M 50 30 A 10 10 0 0 1 40 30" fill="rgba(6, 182, 212, 0.2)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
            <text x="43" y="35" fill="var(--text-primary)" font-size="7" font-family="var(--font-math)">n</text>
            <text x="80" y="15" fill="var(--accent-teal)" font-size="7" font-family="var(--font-math)" font-weight="700">m+n=180°</text>
        </svg>
    `;
}
