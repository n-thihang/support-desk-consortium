/* =========================
   1) DATA GIỮ NGUYÊN TỪ BUNDLE
   ========================= */
const r = {
  mq: { medium: 1e3 },
  countMax: 3e4,
  pointLength: 16,
  ease: 0.05,
  under: {
    color: 15719371,
    size: { w: 1e4, h: 1e4 },
    pos: { x: 0, y: 0, z: -1800 },
    renderOrder: -1500,
  },
  ground: {
    color: 3302490,
    size: { inR: 100, outR: 1e4, seg: 40 },
    pos: { x: -100, y: 150, z: -20 },
    renderOrder: -20,
  },
  map: [
    {
      imgPath: '/misatoto/assets/home/map_20230403.png',
      size: { w: 1e3, h: 1e3 },
      pos: { x: 0, y: 0, z: -0.1 },
      renderOrder: -1,
    },
  ],
}

const o = 200

const i = {
  __camera: {
    pos: [
      { x: 0, y: -3e3, z: 1e3, mobZ: 1e3, rx: Math.PI / 2 },
      { x: 0, y: -1e3, z: 1e3, mobZ: 1e3, rx: Math.PI / 2 },
      { x: 0, y: 0, z: 1200, mobZ: 1200 + o, rx: 0 },
      { x: 0, y: -250, z: 280, mobZ: 280 + o, rx: 0 },
      { x: 205, y: -60, z: 280, mobZ: 280 + o, rx: 0 },
      { x: -85, y: -1, z: 280, mobZ: 280 + o, rx: 0 },
      { x: -159.3, y: 117.5, z: 0, mobZ: 0, rx: 0 },
      { x: -140, y: 118, z: -570, mobZ: -570 + o, rx: 0 },
      { x: 196, y: 150, z: -970, mobZ: -970 + o, rx: 0 },
      { x: 396, y: 150, z: -400, mobZ: -570 + o, rx: 0 },
      { x: -103, y: 149.65, z: 0, mobZ: 0, rx: 0 },
      { x: -250, y: 228, z: 280, mobZ: 280 + o, rx: 0 },
      { x: -60, y: 318, z: 280, mobZ: 280 + o, rx: 0 },
      { x: 0, y: 0, z: 1200, mobZ: 1200, rx: 0 },
      { x: 0, y: -1e3, z: 1e3, mobZ: 1e3, rx: Math.PI / 2 },
      { x: 0, y: -3e3, z: 1e3, mobZ: 1e3, rx: Math.PI / 2 },
    ],
  },
}

const a = {
  __cloud: {
    textures: {
      cloud_1: '/misatoto/assets/home/cloud/cloud_1.png',
      cloud_2: '/misatoto/assets/home/cloud/cloud_2.png',
      cloud_light_1: '/misatoto/assets/home/cloud/cloud_light_1.png',
      cloud_light_2: '/misatoto/assets/home/cloud/cloud_light_2.png',
      cloud_light_3: '/misatoto/assets/home/cloud/cloud_light_3.png',
      cloud_light_4: '/misatoto/assets/home/cloud/cloud_light_4.png',
      cloud_light_5: '/misatoto/assets/home/cloud/cloud_light_5.png',
    },
    cloud: [
      {
        texture: 'cloud_light_5',
        mesh: null,
        material: null,
        size: { w: 1843.2, h: 511.2 },
        pos: { x: 750, y: -1900, z: 700, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_1',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 276 },
        pos: { x: -200, y: -1850, z: 600, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 1945.6, h: 446.5 },
        pos: { x: -400, y: -1800, z: 650, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_3',
        mesh: null,
        material: null,
        size: { w: 1843.2, h: 351 },
        pos: { x: -1e3, y: -1700, z: 850, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_2',
        mesh: null,
        material: null,
        size: { w: 1024, h: 246 },
        pos: { x: 700, y: -1650, z: 900, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_4',
        mesh: null,
        material: null,
        size: { w: 1638.4, h: 328 },
        pos: { x: -700, y: -1600, z: 950, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_2',
        mesh: null,
        material: null,
        size: { w: 819.2, h: 196.8 },
        pos: { x: -700, y: -1550, z: 1100, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_5',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 340.8 },
        pos: { x: 680, y: -1500, z: 1050, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 282 },
        pos: { x: -350, y: -1400, z: 1250, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_2',
        mesh: null,
        material: null,
        size: { w: 1024, h: 240 },
        pos: { x: -900, y: -1350, z: 1400, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_3',
        mesh: null,
        material: null,
        size: { w: 1024, h: 195 },
        pos: { x: 900, y: -1300, z: 1400, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_4',
        mesh: null,
        material: null,
        size: { w: 1126.4, h: 410 * 0.55 },
        pos: { x: 300, y: -1250, z: 1400, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_5',
        mesh: null,
        material: null,
        size: { w: 921.6, h: 255.6 },
        pos: { x: -600, y: -1300, z: 1580, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 819.2, h: 188 },
        pos: { x: -1200, y: -1200, z: 1700, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_2',
        mesh: null,
        material: null,
        size: { w: 1024, h: 240 },
        pos: { x: 100, y: -1200, z: 1660, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_1',
        mesh: null,
        material: null,
        size: { w: 819.2, h: 184 },
        pos: { x: 500, y: -1200, z: 1700, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_4',
        mesh: null,
        material: null,
        size: { w: 1024, h: 205 },
        pos: { x: 1e3, y: -1300, z: 1650, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_5',
        mesh: null,
        material: null,
        size: { w: 1843.2, h: 511.2 },
        pos: { x: 1050, y: -400, z: 1100, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 1433.6, h: 329 },
        pos: { x: -750, y: -500, z: 1200, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_2',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 295.2 },
        pos: { x: -780, y: -350, z: 1e3, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_3',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 234 },
        pos: { x: -500, y: -300, z: 650, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 282 },
        pos: { x: 650, y: -200, z: 600, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_2',
        mesh: null,
        material: null,
        size: { w: 1638.4, h: 384 },
        pos: { x: -350, y: -200, z: 1650, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 246 },
        pos: { x: 800, y: -100, z: 1420, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_4',
        mesh: null,
        material: null,
        size: { w: 1228.8, h: 246 },
        pos: { x: 500, y: 500, z: 800, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_5',
        mesh: null,
        material: null,
        size: { w: 409.6, h: 568 * 0.2 },
        pos: { x: -200, y: 600, z: 500, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 409.6, h: 94 },
        pos: { x: 500, y: 600, z: 500, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_2',
        mesh: null,
        material: null,
        size: { w: 409.6, h: 96 },
        pos: { x: 100, y: 800, z: 500, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_3',
        mesh: null,
        material: null,
        size: { w: 409.6, h: 96 },
        pos: { x: -800, y: 1e3, z: 500, rx: Math.PI / 2, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 209, h: 48.5 },
        pos: { x: -250, y: 60, z: 500, rx: 0, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_1',
        mesh: null,
        material: null,
        size: { w: 141, h: 34 },
        pos: { x: -170, y: 35, z: 600, rx: 0, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_1',
        mesh: null,
        material: null,
        size: { w: 209, h: 48.5 },
        pos: { x: 220, y: 180, z: 500, rx: 0, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_2',
        mesh: null,
        material: null,
        size: { w: 143.36, h: 492 * 0.07 },
        pos: { x: 200, y: 150, z: 560, rx: 0, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_5',
        mesh: null,
        material: null,
        size: { w: 204.8, h: 568 * 0.1 },
        pos: { x: 220, y: -120, z: 500, rx: 0, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_1',
        mesh: null,
        material: null,
        size: { w: 141, h: 34 },
        pos: { x: 200, y: -120, z: 600, rx: 0, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_3',
        mesh: null,
        material: null,
        size: { w: 143.36, h: 390 * 0.07 },
        pos: { x: -240, y: -140, z: 550, rx: 0, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_light_2',
        mesh: null,
        material: null,
        size: { w: 204.8, h: 48 },
        pos: { x: -150, y: -220, z: 500, rx: 0, ry: 0, rz: 0 },
        colorType: 1,
      },
      {
        texture: 'cloud_2',
        mesh: null,
        material: null,
        size: { w: 143.36, h: 492 * 0.07 },
        pos: { x: -160, y: -170, z: 600, rx: 0, ry: 0, rz: 0 },
        colorType: 2,
      },
      {
        texture: 'cloud_light_3',
        mesh: null,
        material: null,
        size: { w: 143.36, h: 390 * 0.07 },
        pos: { x: 300, y: -50, z: 550, rx: 0, ry: 0, rz: 0 },
        colorType: 1,
      },
    ],
  },
}

const h = {
  __sunlight: {
    color1: 16775668,
    color2: 16638126,
    beam: [
      {
        size: { w: 40, h: 2000 },
        pos: {
          x: -110,
          y: -780,
          z: 1400,
          rx: Math.PI / 2,
          ry: 0,
          rz: (-Math.PI / 2) * 0.1,
        },
        color: 16775668,
      },
      {
        size: { w: 160, h: 2000 },
        pos: {
          x: -330,
          y: -290,
          z: 1550,
          rx: Math.PI / 2,
          ry: 0,
          rz: (-Math.PI / 2) * 0.1,
        },
        color: 16775668,
      },
      {
        size: { w: 100, h: 2000 },
        pos: {
          x: -420,
          y: -430,
          z: 1550,
          rx: Math.PI / 2,
          ry: 0,
          rz: (-Math.PI / 2) * 0.1,
        },
        color: 16775668,
      },
      {
        size: { w: 170, h: 2000 },
        pos: {
          x: -870,
          y: -290,
          z: 1520,
          rx: Math.PI / 2,
          ry: 0,
          rz: (-Math.PI / 2) * 0.1,
        },
        color: 16775668,
      },
      {
        size: { w: 180, h: 2000 },
        pos: {
          x: -750,
          y: -730,
          z: 1400,
          rx: Math.PI / 2,
          ry: 0,
          rz: (-Math.PI / 2) * 0.1,
        },
        color: 16775668,
      },
      {
        size: { w: 40, h: 2000 },
        pos: {
          x: -680,
          y: -470,
          z: 1400,
          rx: Math.PI / 2,
          ry: 0,
          rz: (-Math.PI / 2) * 0.1,
        },
        color: 16775668,
      },
    ],
  },
}

const n = {
  __chara: {
    chara: [
      {
        imgPath: '/misatoto/assets/home/kagura_body.png',
        parts: [
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/kagura_body.png',
            size: { w: 240, h: 120 },
            pos: { x: 0, y: -23, z: 0 },
            degree: -1,
            degreeX: 0.5,
            degreeY: 0.5,
            renderOrder: 50,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/kagura_hand_right.png',
            size: { w: 48, h: 69 },
            pos: { x: -39, y: 48, z: 1 },
            degree: 0,
            degreeX: 5,
            degreeY: 0,
            renderOrder: 51,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/kagura_hand_left.png',
            size: { w: 17, h: 38 },
            pos: { x: 109, y: 26, z: 1 },
            degree: Math.PI,
            degreeX: 5,
            degreeY: 0,
            renderOrder: 51,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/kagura_dragon.png',
            size: { w: 113, h: 74 },
            pos: { x: -64, y: -1, z: 2 },
            degree: 1,
            degreeX: 0.5,
            degreeY: 1,
            renderOrder: 52,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/kagura_head.png',
            size: { w: 76, h: 106 },
            pos: { x: 33, y: 7, z: 3 },
            degree: 0,
            degreeX: 2,
            degreeY: 0.5,
            renderOrder: 53,
          },
        ],
        size: { w: 240, h: 240 },
        pos: { x: 0, y: -250, z: 50 },
        renderOrder: 50,
      },
      {
        imgPath: '/misatoto/assets/home/ayu_body.png',
        parts: [
          {
            type: 'stop',
            img: '/misatoto/assets/home/ayu_body.png',
            size: { w: 180, h: 180 },
            pos: { x: 0, y: 0, z: 0 },
            renderOrder: 50,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/ayu_fish.png',
            size: { w: 76, h: 23 },
            pos: { x: 43, y: -37, z: 1 },
            degree: -1,
            degreeX: 1.25,
            degreeY: 0.25,
            renderOrder: 51,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/ayu_head.png',
            size: { w: 16, h: 21 },
            pos: { x: -24, y: 22, z: 1 },
            degree: 1,
            degreeX: 0.5,
            degreeY: 1,
            renderOrder: 51,
          },
        ],
        size: { w: 180, h: 180 },
        pos: { x: 205, y: -60, z: 50 },
        renderOrder: 50,
      },
      {
        imgPath: '/misatoto/assets/home/yamakujira_body.png',
        parts: [
          {
            type: 'stop',
            img: '/misatoto/assets/home/yamakujira_body.png',
            size: { w: 180, h: 180 },
            pos: { x: 0, y: 0, z: 0 },
            renderOrder: 50,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/yamakujira_canning.png',
            size: { w: 151, h: 103 },
            pos: { x: 2, y: -5, z: 1 },
            degree: 0,
            degreeX: 0.5,
            degreeY: 2,
            renderOrder: 51,
          },
        ],
        size: { w: 180, h: 180 },
        pos: { x: -85, y: -1, z: 50 },
        renderOrder: 50,
      },
      {
        imgPath: '/misatoto/assets/home/fujiya_body.png',
        parts: [
          {
            type: 'stop',
            img: '/misatoto/assets/home/fujiya_body.png',
            size: { w: 180, h: 180 },
            pos: { x: 0, y: 0, z: 0 },
            renderOrder: -400,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/fujiya_head.png',
            size: { w: 90, h: 39 },
            pos: { x: 34, y: 18, z: 1 },
            degree: 0,
            degreeX: 0.5,
            degreeY: 2,
            renderOrder: -400,
          },
        ],
        size: { w: 180, h: 180 },
        pos: { x: -140, y: 118, z: -800 },
        renderOrder: -400,
      },
      {
        imgPath: '/misatoto/assets/home/hanadastore_shop.png',
        parts: [
          {
            type: 'stop',
            img: '/misatoto/assets/home/hanadastore_shop.png',
            size: { w: 180, h: 180 },
            pos: { x: 0, y: 0, z: 0 },
            renderOrder: -1200,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/hanadastore_lunch.png',
            size: { w: 29, h: 23 },
            pos: { x: 12, y: -51, z: 1 },
            degree: 0,
            degreeX: 1,
            degreeY: 0.5,
            renderOrder: -1199,
          },
          {
            type: 'rotate',
            img: '/misatoto/assets/home/hanadastore_clock_hour.png',
            size: { w: 1.7578125, h: 19.3359375 },
            pos: { x: 28.5, y: -22, z: 1.1 },
            degree: 1,
            deltaDegree: 5e-4,
            renderOrder: -1198,
          },
          {
            type: 'rotate',
            img: '/misatoto/assets/home/hanadastore_clock_minute.png',
            size: { w: 1.7578125, h: 19.3359375 },
            pos: { x: 28.5, y: -22, z: 1.2 },
            degree: 1.5,
            deltaDegree: 0.001,
            renderOrder: -1197,
          },
          {
            type: 'rotate',
            img: '/misatoto/assets/home/hanadastore_clock_second.png',
            size: { w: 1.7578125, h: 19.3359375 },
            pos: { x: 28.5, y: -22, z: 1.3 },
            degree: 0,
            deltaDegree: 0.01,
            renderOrder: -1196,
          },
        ],
        size: { w: 180, h: 180 },
        pos: { x: 196, y: 150, z: -1200 },
        renderOrder: -1200,
      },
      {
        imgPath: '/misatoto/assets/home/aozorafield_body.png',
        parts: [
          {
            type: 'stop',
            img: '/misatoto/assets/home/aozorafield_body.png',
            size: { w: 180, h: 180 },
            pos: { x: 0, y: 0, z: 0 },
            renderOrder: 50,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/aozorafield_head.png',
            size: { w: 108, h: 70 },
            pos: { x: -36, y: -55, z: 1 },
            degree: 0,
            degreeX: 0.5,
            degreeY: 2,
            renderOrder: 51,
          },
        ],
        size: { w: 180, h: 180 },
        pos: { x: -250, y: 228, z: 50 },
        renderOrder: 50,
      },
      {
        imgPath: '/misatoto/assets/home/bali_sea.png',
        parts: [
          {
            type: 'stop',
            img: '/misatoto/assets/home/bali_sea.png',
            size: { w: 180, h: 180 },
            pos: { x: 0, y: 0, z: 0 },
            renderOrder: 50,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/bali_jukung_1.png',
            size: { w: 180, h: 68 },
            pos: { x: 0, y: 45, z: 1 },
            degree: 1,
            degreeX: 0.5,
            degreeY: 1.5,
            renderOrder: 51,
          },
          {
            type: 'fluctuate',
            img: '/misatoto/assets/home/bali_jukung_2.png',
            size: { w: 180, h: 68 },
            pos: { x: 0, y: -30, z: 1 },
            degree: 2,
            degreeX: 0.5,
            degreeY: 1.5,
            renderOrder: 51,
          },
        ],
        size: { w: 180, h: 180 },
        pos: { x: -60, y: 318, z: 50 },
        renderOrder: 50,
      },
    ],
  },
}

// Sub-chara + Town như bundle bạn dán:
const l = Object.assign({}, r, i, a, h, n, {
  __subChara: {
    textures: {
      fujiya_all: '/misatoto/assets/home/fujiya_all.png',
      hanadastore_all: '/misatoto/assets/home/hanadastore_all.png',
      mayor: '/misatoto/assets/home/mayor.png',
      misabo: '/misatoto/assets/home/misabo.png',
      boars: '/misatoto/assets/home/boars.png',
      canoe: '/misatoto/assets/home/canoe.png',
      house_2: '/misatoto/assets/home/house_2.png',
      house_3: '/misatoto/assets/home/house_3.png',
    },
    subChara: [
      {
        texture: 'fujiya_all',
        size: { w: 160, h: 160 },
        pos: { x: 105, y: 180, z: 49 },
        renderOrder: 49,
      },
      {
        texture: 'hanadastore_all',
        size: { w: 160, h: 160 },
        pos: { x: 270, y: 120, z: 49 },
        renderOrder: 49,
      },
      {
        texture: 'mayor',
        size: { w: 70, h: 70 },
        pos: { x: -109, y: 209, z: 49 },
        renderOrder: 49,
      },
      {
        texture: 'misabo',
        size: { w: 50, h: 50 },
        pos: { x: -78, y: 201, z: 48 },
        renderOrder: 48,
      },
      {
        texture: 'boars',
        size: { w: 160, h: 160 },
        pos: { x: -250, y: -145, z: 48 },
        renderOrder: 48,
      },
      {
        texture: 'canoe',
        size: { w: 100, h: 100 },
        pos: { x: 95, y: 287, z: 48 },
        renderOrder: 48,
      },
      {
        texture: 'house_2',
        size: { w: 39, h: 39 },
        pos: { x: -166, y: 128.6, z: 0 },
        renderOrder: 1,
      },
      {
        texture: 'house_3',
        size: { w: 32, h: 32 },
        pos: { x: -109, y: 159, z: 0 },
        renderOrder: 1,
      },
    ],
  },
  __town: {
    textures: {
      house_1: '/misatoto/assets/home/house_1.png',
      tree_1: '/misatoto/assets/home/tree_1.png',
      tree_2: '/misatoto/assets/home/tree_2.png',
      mayor: '/misatoto/assets/home/mayor.png',
      misabo: '/misatoto/assets/home/misabo-stand.png',
    },
    town: [
      {
        texture: 'house_1',
        parts: {
          body: {
            size: { w: 300, h: 300 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -400,
          },
        },
        size: { w: 300, h: 300 },
        pos: { x: 0, y: 112, z: -400 },
        renderOrder: -400,
      },
      {
        texture: 'house_1',
        parts: {
          body: {
            size: { w: 300, h: 300 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -800,
          },
        },
        size: { w: 300, h: 300 },
        pos: { x: -400, y: 155, z: -800 },
        renderOrder: -800,
      },
      {
        texture: 'house_1',
        parts: {
          body: {
            size: { w: 300, h: 300 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1600,
          },
        },
        size: { w: 300, h: 300 },
        pos: { x: -1200, y: 190, z: -1600 },
        renderOrder: -1600,
      },
      {
        texture: 'house_1',
        parts: {
          body: {
            size: { w: 300, h: 300 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1600,
          },
        },
        size: { w: 300, h: 300 },
        pos: { x: 480, y: 190, z: -1600 },
        renderOrder: -1600,
      },
      {
        texture: 'house_1',
        parts: {
          body: {
            size: { w: 300, h: 300 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1000,
          },
        },
        size: { w: 300, h: 300 },
        pos: { x: 580, y: 190, z: -1000 },
        renderOrder: -1000,
      },
      {
        texture: 'mayor',
        parts: {
          body: {
            size: { w: 160, h: 160 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -400,
          },
        },
        size: { w: 160, h: 160 },
        pos: { x: -220, y: 50, z: -400 },
        renderOrder: -400,
      },
      {
        texture: 'misabo',
        parts: {
          body: {
            size: { w: 150, h: 150 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -900,
          },
        },
        size: { w: 150, h: 150 },
        pos: { x: 125, y: 90, z: -850 },
        renderOrder: -900,
      },
      {
        texture: 'tree_1',
        parts: {
          body: {
            size: { w: 90, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -800,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: 20, y: 115, z: -800 },
        renderOrder: -800,
      },
      {
        texture: 'tree_1',
        parts: {
          body: {
            size: { w: 90, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1320,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: 130, y: 150, z: -1320 },
        renderOrder: -1320,
      },
      {
        texture: 'tree_1',
        parts: {
          body: {
            size: { w: 81, h: 162 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1321,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: 80, y: 142, z: -1321 },
        renderOrder: -1321,
      },
      {
        texture: 'tree_2',
        parts: {
          body: {
            size: { w: 60, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1320,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: -20, y: 150, z: -1320 },
        renderOrder: -1320,
      },
      {
        texture: 'tree_1',
        parts: {
          body: {
            size: { w: 90, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1500,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: 680, y: 150, z: -1500 },
        renderOrder: -1500,
      },
      {
        texture: 'tree_2',
        parts: {
          body: {
            size: { w: 60, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1500,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: 760, y: 150, z: -1500 },
        renderOrder: -1500,
      },
      {
        texture: 'tree_1',
        parts: {
          body: {
            size: { w: 90, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1400,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: -950, y: 150, z: -1400 },
        renderOrder: -1400,
      },
      {
        texture: 'tree_2',
        parts: {
          body: {
            size: { w: 60, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1400,
          },
        },
        size: { w: 60, h: 180 },
        pos: { x: -450, y: 150, z: -1400 },
        renderOrder: -1400,
      },
      {
        texture: 'tree_1',
        parts: {
          body: {
            size: { w: 90, h: 180 },
            pos: { x: 0, y: 0, z: 1 },
            renderOrder: -1400,
          },
        },
        size: { w: 90, h: 180 },
        pos: { x: -530, y: 150, z: -1400 },
        renderOrder: -1400,
      },
    ],
  },
})

/* =========================
     2) ENGINE DỄ ĐỌC (GSAP v2 + Three.js)
     ========================= */

// Timeline điều khiển tiến trình cuộn (0..1) -> scrollTop (0..countMax)
class TimelineManager {
  constructor(options = {}) {
    this.options = Object.assign(
      { changeClouds: () => {}, showSunlight: () => {} },
      options
    )
    this.countMax = r.countMax
    this.counter = { var: 0 }
    this.scrollTop = 0
    this.isShowLogo = false
    this.isHideButton = false

    this.headerLogo = document.getElementsByClassName('SiteHeader__logo')[0]
    this.scrollButton = document.getElementsByClassName(
      'HomeContents__scrollButton'
    )[0]

    this.tl = new TimelineLite({
      paused: true,
      onUpdate: this.updateTL.bind(this),
    })
    this.addTimeLine()
  }

  addTimeLine() {
    const step = 1 / (r.pointLength - 1)
    let t = 0

    t += 2 * step
    this.tl.add(
      TweenLite.to(this.counter, 3, {
        var: t,
        ease: Power0.easeNone,
        onUpdate: () => {
          this.showLogo(this.counter.var)
          this.options.showSunlight(this.counter.var)
        },
      })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.0, { var: t, ease: Power0.easeNone })
    )

    t += 1 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, { var: t, ease: Power0.easeNone })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 1 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, { var: t, ease: Power0.easeNone })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 1 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, { var: t, ease: Power0.easeNone })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 2 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, { var: t, ease: Power0.easeNone })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 1 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, { var: t, ease: Power0.easeNone })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 3 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, { var: t, ease: Power0.easeNone })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 1 * step
    this.tl.add(
      TweenLite.to(this.counter, 2.5, {
        var: t,
        ease: Power0.easeNone,
        onUpdate: () => this.options.changeClouds(this.counter.var),
      })
    )
    this.tl.add(
      TweenLite.to(this.counter, 1.5, { var: t, ease: Power0.easeNone })
    )

    t += 3 * step
    this.tl.add(
      TweenLite.to(this.counter, 3.0, {
        var: t,
        ease: Power0.easeNone,
        onUpdate: () => this.hideButton(this.counter.var),
      })
    )
  }

  progress(p) {
    this.tl.progress(p)
  }

  updateTL() {
    let v = this.counter.var
    if (v < 0) v = 0
    this.scrollTop = Math.floor(v * this.countMax)
    if (this.scrollTop > this.countMax) this.scrollTop = this.countMax
    if (this.scrollTop < 0) this.scrollTop = 0
  }

  getScrollTop() {
    return this.scrollTop
  }

  showLogo(p) {
    if (p < 0.04) {
      if (this.isShowLogo) {
        this.isShowLogo = false
        this.headerLogo?.classList.add('is-hide')
      }
    } else {
      if (!this.isShowLogo) {
        this.isShowLogo = true
        this.headerLogo?.classList.remove('is-hide')
      }
    }
  }

  hideButton(p) {
    if (p < 0.88) {
      if (this.isHideButton) {
        this.isHideButton = false
        this.scrollButton?.classList.remove('is-hide')
      }
    } else {
      if (!this.isHideButton) {
        this.isHideButton = true
        this.scrollButton?.classList.add('is-hide')
      }
    }
  }
}

// WebGL: dựng scene, assets, và di chuyển camera theo tiến trình
class WebGLManager {
  constructor() {
    this.mqM = l.mq.medium
    this.windowW = window.innerWidth

    this.wrap = document.getElementsByClassName('Map')[0]
    this.canvas = document.getElementById('canvas-bg')

    this.countMax = l.countMax
    this.scrollTop = 0
    this.progress = 0
    this.ease = l.ease

    this.vertices = []
    this.charas = []
    this.beams = []
    this.isCloudColor = false

    const hooks = {
      changeClouds: this.changeClouds.bind(this),
      showSunlight: this.showSunlight.bind(this),
    }
    this.timelineManager = new TimelineManager(hooks)
  }

  start() {
    this.initThree()
    this.initCamera()
    this.initObject()
  }

  initThree() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      canvas: this.canvas,
      alpha: true,
    })
    let dpr = window.devicePixelRatio || 1
    if (dpr > 1.5) dpr = 1.5
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(this.wrap.clientWidth, this.wrap.clientHeight)
    this.scene = new THREE.Scene()

    const ptsXY = [],
      ptsZ = [],
      ptsMobZ = [],
      ptsRX = []
    for (const k of l.__camera.pos) {
      ptsXY.push(new THREE.Vector2(k.x, k.y))
      ptsZ.push(new THREE.Vector2(k.z, 0))
      ptsMobZ.push(new THREE.Vector2(k.mobZ, 0))
      ptsRX.push(new THREE.Vector2(k.rx, 0))
    }
    const curveXY = new THREE.SplineCurve(ptsXY)
    const curveZ = new THREE.SplineCurve(ptsZ)
    const curveMob = new THREE.SplineCurve(ptsMobZ)
    const curveRX = new THREE.SplineCurve(ptsRX)

    const XY = curveXY.getPoints(this.countMax - 1)
    const Z = curveZ.getPoints(this.countMax - 1)
    const MZ = curveMob.getPoints(this.countMax - 1)
    const RX = curveRX.getPoints(this.countMax - 1)

    for (let i = 0; i < XY.length; i++) {
      this.vertices[i] = {
        pc: { x: XY[i].x, y: XY[i].y, z: Z[i].x, rx: RX[i].x },
        mob: { x: XY[i].x, y: XY[i].y, z: MZ[i].x, rx: RX[i].x },
      }
    }
  }

  initCamera() {
    this.camera = new THREE.PerspectiveCamera(
      45,
      this.wrap.clientWidth / this.wrap.clientHeight,
      1,
      3000
    )
    this.camera.position.set(0, 0, 1000)
    this.camera.rotation.set(Math.PI / 2, 0, 0)
  }

  initObject() {
    this.loadTexture(l.__cloud.textures, () => {
      this.canvas.classList.add('is-loaded')
    })
    this.setupCloud()
    this.setupSunlight()
    this.setupMap()
    this.setupUnderground()
    this.setupChara()

    this.loadTexture(l.__subChara.textures, () => {})
    this.setupSubChara()

    this.loadTexture(l.__town.textures, () => {})
    this.setupTown()

    this.scene.fog = new THREE.Fog(15719371, 1600, 2200)
  }

  loadTexture(dict, done) {
    const total = Object.keys(dict).length
    let loaded = 0
    for (const key in dict) {
      const url = dict[key]
      dict[key] = new THREE.TextureLoader().load(url, tex => {
        tex.minFilter = THREE.LinearFilter
        if (++loaded === total) done()
      })
    }
  }

  setupCloud() {
    for (const def of l.__cloud.cloud) {
      const tex = l.__cloud.textures[def.texture]
      const geo = new THREE.PlaneBufferGeometry(def.size.w, def.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.5,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(def.pos.x, def.pos.y, def.pos.z)
      mesh.rotation.set(def.pos.rx, def.pos.ry, def.pos.rz)
      def.mesh = mesh
      def.material = mat
      this.scene.add(mesh)
    }
  }

  setupUnderground() {
    const geo = new THREE.PlaneGeometry(l.under.size.w, l.under.size.h, 1)
    const mat = new THREE.MeshBasicMaterial({
      color: l.under.color,
      side: THREE.DoubleSide,
    })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(l.under.pos.x, l.under.pos.y, l.under.pos.z)
    this.scene.add(mesh)
  }

  setupGround() {
    const geo = new THREE.RingGeometry(
      l.ground.size.inR,
      l.ground.size.outR,
      l.ground.size.seg
    )
    const mat = new THREE.MeshBasicMaterial({
      color: l.ground.color,
      side: THREE.DoubleSide,
    })
    const ring = new THREE.Mesh(geo, mat)
    ring.renderOrder = l.ground.renderOrder
    ring.position.set(l.ground.pos.x, l.ground.pos.y, l.ground.pos.z)
    this.scene.add(ring)
  }

  setupMap() {
    const tex = new THREE.TextureLoader().load(
      l.map[0].imgPath,
      () => this.setupGround(),
      undefined,
      () => this.setupGround()
    )
    tex.minFilter = THREE.LinearFilter

    const geo = new THREE.PlaneBufferGeometry(
      l.map[0].size.w,
      l.map[0].size.h,
      1
    )
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.renderOrder = l.map.renderOrder
    mesh.position.set(l.map[0].pos.x, l.map[0].pos.y, l.map[0].pos.z)
    this.scene.add(mesh)
  }

  setupChara() {
    for (let c = 0; c < l.__chara.chara.length; c++) {
      const def = l.__chara.chara[c]
      const group = new THREE.Group()
      for (let p = 0; p < def.parts.length; p++) {
        const part = def.parts[p]
        const tex = new THREE.TextureLoader().load(part.img)
        tex.magFilter = THREE.LinearFilter
        tex.minFilter = THREE.LinearFilter
        const geo = new THREE.PlaneBufferGeometry(part.size.w, part.size.h, 1)
        const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
        const mesh = new THREE.Mesh(geo, mat)
        mesh.name = part.type
        mesh.renderOrder = part.renderOrder
        mesh.position.set(part.pos.x, part.pos.y, part.pos.z)
        group.add(mesh)
      }
      group.renderOrder = def.renderOrder
      group.position.set(def.pos.x, def.pos.y, def.pos.z)
      this.charas[c] = group
      this.scene.add(group)
    }
  }

  setupSubChara() {
    for (const def of l.__subChara.subChara) {
      const tex = l.__subChara.textures[def.texture]
      const geo = new THREE.PlaneBufferGeometry(def.size.w, def.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.renderOrder = def.renderOrder
      mesh.position.set(def.pos.x, def.pos.y, def.pos.z)
      this.scene.add(mesh)
    }
  }

  setupTown() {
    for (const def of l.__town.town) {
      const group = new THREE.Group()
      const tex = l.__town.textures[def.texture]
      const body = def.parts.body
      const geo = new THREE.PlaneBufferGeometry(body.size.w, body.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(body.pos.x, body.pos.y, body.pos.z)
      group.add(mesh)
      group.renderOrder = def.renderOrder
      group.position.set(def.pos.x, def.pos.y, def.pos.z)
      this.scene.add(group)
    }
  }

  changeClouds(p) {
    if (p < 0.79) {
      if (this.isCloudColor) {
        this.isCloudColor = false
        this.wrap?.classList.remove('is-evening')
        for (const c of l.__cloud.cloud) c.mesh.material.color.setHex(0xffffff)
        for (let i = 0; i < this.beams.length; i++)
          this.beams[i].position.z = l.__sunlight.beam[i].pos.z
        this.scene.fog.color.setHex(15719371)
      }
    } else if (!this.isCloudColor) {
      this.isCloudColor = true
      this.wrap?.classList.add('is-evening')
      for (const c of l.__cloud.cloud) {
        const tint = c.colorType === 2 ? 16711581 : 16637601
        c.mesh.material.color.setHex(tint)
      }
      for (let i = 0; i < this.beams.length; i++)
        this.beams[i].position.z = l.__sunlight.beam[i].pos.z + 1e4
      this.scene.fog.color.setHex(16708567)
    }
  }

  showSunlight(p) {
    if (p < 0.1) {
      const a = 10 * p,
        b = 1 - 10 * p
      for (let i = 0; i < this.beams.length; i++) {
        const s = i % 2 === 0 ? a : b
        if (s < 1e-4) s = 1e-4
        this.beams[i].scale.x = s
      }
    }
  }

  getScrollTop() {
    this.scrollTop = this.timelineManager.getScrollTop()
  }

  scroll(y) {
    let t = y
    if (t < 0) t = 0
    const s = t / (document.body.offsetHeight - window.innerHeight)
    this.timelineManager.progress(s)
  }

  render() {
    // animate parts
    for (let i = 0; i < this.charas.length; i++) {
      const group = this.charas[i]
      const N = group.children.length
      for (let j = 0; j < N; j++) {
        const mesh = group.children[j]
        const part = l.__chara.chara[i].parts[j]
        if (mesh.name === 'fluctuate') {
          part.degree += 0.025
          const r = part.degree
          mesh.position.x = part.degreeX * Math.cos(r) + part.pos.x
          mesh.position.y = part.degreeY * Math.sin(r) + part.pos.y
        } else if (mesh.name === 'rotate') {
          part.degree += part.deltaDegree
          mesh.rotation.z = -(Math.PI / 2) * part.degree
        }
      }
    }

    this.getScrollTop()
    if (!this._started) {
      this._started = true
      this.progress = this.scrollTop
    }
    this.progress += (this.scrollTop - this.progress) * this.ease

    let t = Math.floor(this.progress)
    if (t >= this.countMax) t = this.countMax - 1

    const useMob = this.windowW < this.mqM
    const v = this.vertices[t][useMob ? 'mob' : 'pc']

    this.camera.position.set(v.x, v.y, v.z)
    this.camera.rotation.x = this.vertices[t].pc.rx

    this.renderer.render(this.scene, this.camera)
  }

  resize() {
    this.windowW = window.innerWidth
    this.camera.aspect = this.wrap.clientWidth / this.wrap.clientHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.wrap.clientWidth, this.wrap.clientHeight)
  }

  setupSunlight() {
    for (let i = 0; i < l.__sunlight.beam.length; i++) {
      const def = l.__sunlight.beam[i]
      const geo = new THREE.PlaneGeometry(def.size.w, def.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({
        color: l.__sunlight.color1,
        side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(def.pos.x, def.pos.y, def.pos.z)
      mesh.rotation.set(def.pos.rx, def.pos.ry, def.pos.rz)
      this.beams[i] = mesh
      this.scene.add(mesh)
    }
  }
}

// Parallax opacity cho các item overlay
class ParallaxItem {
  constructor(el) {
    this.el = el
    this.scrollHandle = _.throttle(this.update.bind(this), 33)
  }
  ratio() {
    const rect = this.el.getBoundingClientRect()
    const vh = window.innerHeight || document.documentElement.clientHeight
    if (rect.width === 0) return 0
    const topRatio = rect.top / vh
    if (topRatio < 0) return 0
    if (topRatio > 1) return 1
    return topRatio
  }
  update() {
    const e = 1 - this.ratio() - 0.1
    const opacity = e <= 0 ? 0 : e <= 0.2 ? 5 * e : 1
    this.el.style.opacity = opacity
  }
  scroll() {
    this.scrollHandle()
  }
  resize() {
    this.update()
  }
}

class ParallaxManager {
  constructor() {
    this.items = []
    const nodes = document.getElementsByClassName('js-parallaxItem')
    _.forEach(nodes, el => this.items.push(new ParallaxItem(el)))
    this.resize()
  }
  scroll() {
    for (const it of this.items) it.scroll()
  }
  resize() {
    for (const it of this.items) it.resize()
  }
}

// App trang chủ
class HomeApp {
  constructor() {
    this.loop = this.loop.bind(this)
    this.resize = this.resize.bind(this)
    this.scroll = this.scroll.bind(this)

    document.documentElement.style.background = '#efdbcb'
    document.body.style.background = '#efdbcb'
    document.body.style.overscrollBehavior = 'none'

    this.scrollShowManager = new ParallaxManager()
    this.webglManager = new WebGLManager()

    this.logo = document.querySelector('.HomeStoryHeader__logo')
    this.sceneDom = document.getElementsByClassName('js-scene')
    this.scenes = []
    for (let i = 0; i < this.sceneDom.length; i++)
      this.scenes.push(this.sceneDom[i])

    this.currentID = 0
    this.offsetTops = []
    this.windowH = window.innerHeight
  }

  start() {
    this.getOffsetTop()
    this.webglManager.start()
    this.attachEvents()
    this.startRAF()
    this.showLogo()
  }

  showLogo() {
    this.logo?.classList.add('is-show')
  }

  attachEvents() {
    window.addEventListener('resize', this.resize)
    this.resize()

    window.addEventListener('scroll', this.scroll)
    this.scroll()

    this.setupBtnScroll()
  }

  loop() {
    this.webglManager.render()
    this._raf = requestAnimationFrame(this.loop)
  }

  startRAF() {
    if (this._running) return
    this._running = true
    this._raf = requestAnimationFrame(this.loop)
  }

  stopRAF() {
    this._running = false
    cancelAnimationFrame(this._raf)
  }

  resize() {
    this.windowH = window.innerHeight
    this.webglManager.resize()
    this.getOffsetTop()
    this.scrollShowManager.resize()
  }

  scroll() {
    let y = window.pageYOffset || document.documentElement.scrollTop
    if (y < 0) y = 0
    this.scrollCheck(y)
    this.webglManager.scroll(y)
    this.scrollShowManager.scroll()
  }

  scrollCheck(y) {
    for (let i = 0; i < this.offsetTops.length; i++) {
      if (y <= this.offsetTops[i]) {
        this.currentID = i
        return
      }
    }
  }

  getOffsetTop() {
    const tops = []
    for (let i = 0; i < this.sceneDom.length; i++) {
      const t =
        this.sceneDom[i].getBoundingClientRect().top + window.pageYOffset
      tops.push(t)
    }
    this.offsetTops = []
    for (let i = 0; i < tops.length - 1; i++) {
      const s = tops[i + 1] - 0.1 * this.windowH
      this.offsetTops.push(s)
    }
    this.offsetTops.push(document.body.offsetHeight)
  }

  setupBtnScroll() {
    const btn = document.getElementsByClassName('HomeContents__scrollButton')[0]
    btn?.addEventListener('click', e => {
      e.preventDefault()
      if (this.currentID >= this.scenes.length - 1) return
      const next = this.scenes[this.currentID + 1]
      const rect = next.getBoundingClientRect()
      const y = window.pageYOffset + rect.top
      TweenMax.to(window, 1.8, {
        scrollTo: { y, autoKill: false },
        ease: Power3.easeInOut,
      })
    })
  }
}

// Khởi động
;(function boot() {
  new HomeApp().start()
})()
