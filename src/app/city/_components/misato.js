// ===== Config gốc ghép từ r, i, a, h, n =====
const CONFIG = {
  mq: { medium: 1000 },
  countMax: 30000,
  pointLength: 16,
  ease: 0.05,

  // Mặt đất phía dưới (màu, kích thước, vị trí, renderOrder)
  under: {
    color: 0xefe3fb,
    size: { w: 10000, h: 10000 },
    pos: { x: 0, y: 0, z: -1800 },
    renderOrder: -1500,
  },

  // Vòng tròn mặt đất (ring) để tạo cảm giác độ sâu
  ground: {
    color: 0x3252ba,
    size: { inR: 100, outR: 10000, seg: 40 },
    pos: { x: -100, y: 150, z: -20 },
    renderOrder: -20,
  },

  // Bản đồ chính (một plane texture)
  map: [
    {
      imgPath: '/misatoto/assets/home/map_20230403.png',
      size: { w: 1000, h: 1000 },
      pos: { x: 0, y: 0, z: -0.1 },
      renderOrder: -1,
    },
  ],

  // Các keyframe cho đường đi/ góc quay của camera (pc vs mob)
  __camera: {
    pos: [
      { x: 0, y: -3000, z: 1000, mobZ: 1000, rx: Math.PI / 2 },
      { x: 0, y: -1000, z: 1000, mobZ: 1000, rx: Math.PI / 2 },
      { x: 0, y: 0, z: 1200, mobZ: 1400, rx: 0 },
      { x: 0, y: -250, z: 280, mobZ: 480, rx: 0 },
      { x: 205, y: -60, z: 280, mobZ: 480, rx: 0 },
      { x: -85, y: -1, z: 280, mobZ: 480, rx: 0 },
      { x: -159.3, y: 117.5, z: 0, mobZ: 0, rx: 0 },
      { x: -140, y: 118, z: -570, mobZ: -370, rx: 0 },
      { x: 196, y: 150, z: -970, mobZ: -770, rx: 0 },
      { x: 396, y: 150, z: -400, mobZ: -370, rx: 0 },
      { x: -103, y: 149.65, z: 0, mobZ: 0, rx: 0 },
      { x: -250, y: 228, z: 280, mobZ: 480, rx: 0 },
      { x: -60, y: 318, z: 280, mobZ: 480, rx: 0 },
      { x: 0, y: 0, z: 1200, mobZ: 1200, rx: 0 },
      { x: 0, y: -1000, z: 1000, mobZ: 1000, rx: Math.PI / 2 },
      { x: 0, y: -3000, z: 1000, mobZ: 1000, rx: Math.PI / 2 },
    ],
  },

  // Cloud layers (nhiều plane PNG, có colorType để đổi tone khi “tối”)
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
    // (Danh sách rất dài – giữ logic: mỗi item có size/pos/rotation/colorType)
    cloud: [
      /* ... tất cả entry cloud_* như trong bundle ... */
    ],
  },

  // Tia nắng (plane màu, scaleX thay đổi để “nhấp nháy”)
  __sunlight: {
    color1: 0xffd2a4,
    color2: 0xfdf0ee,
    beam: [
      // mỗi beam có size/pos/rx/ry/rz
      /* ... các beam như bundle ... */
    ],
  },

  // Nhân vật (chara) – group nhiều phần (đầu/tay/đồ vật) với type: stop/fluctuate/rotate
  __chara: {
    chara: [
      // ví dụ:
      // { imgPath: "...kagura_body.png", parts:[{type:"fluctuate", img:"...", size:{...}, pos:{...}, degree/degreeX/degreeY }], size:{...}, pos:{...}, renderOrder:... }
      /* ... copy danh sách chara y như bundle ... */
    ],
  },

  // Sub-objects dán trên map (nhà nhỏ, thuyền, nhân vật…)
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
      /* ... như bundle ... */
    ],
  },

  // Thị trấn (các nhà/cây ở nhiều lớp sâu khác nhau)
  __town: {
    textures: {
      house_1: '/misatoto/assets/home/house_1.png',
      tree_1: '/misatoto/assets/home/tree_1.png',
      tree_2: '/misatoto/assets/home/tree_2.png',
      mayor: '/misatoto/assets/home/mayor.png',
      misabo: '/misatoto/assets/home/misabo-stand.png',
    },
    town: [
      /* ... như bundle ... */
    ],
  },
}

// ===== TimelineManager: đồng bộ scroll <-> tiến trình (GSAP) =====
class TimelineManager {
  constructor(options = {}) {
    this.options = Object.assign(
      { changeClouds: () => {}, showSunlight: () => {} },
      options
    )

    this.countMax = CONFIG.countMax
    this.counter = { var: 0 } // biến chạy 0..1 theo timeline
    this.scrollTop = 0

    this.isShowLogo = false
    this.isShowSunlight = true
    this.isHideButton = false

    this.headerLogo = document.getElementsByClassName('SiteHeader__logo')[0]
    this.scrollButton = document.getElementsByClassName(
      'HomeContents__scrollButton'
    )[0]

    // GSAP TimelineLite (được import trong bundle)
    this.tl = new TimelineLite({
      paused: true,
      onUpdate: this.updateTL.bind(this),
    })
    this.addTimeLine()
  }

  addTimeLine() {
    const step = 1 / (CONFIG.pointLength - 1)
    let t = 0

    t += 2 * step
    this.tl.add(
      TweenLite.to(this.counter, 3, {
        var: t,
        onUpdate: () => {
          this.showLogo(this.counter.var)
          this.options.showSunlight(this.counter.var)
        },
        ease: Power0.easeNone,
      })
    )

    // Sau đó là chuỗi tween 1.0–3.0s giữ nguyên easeNone để kéo dài quãng đường
    // (đúng như bundle – mình giữ nguyên độ dài và các mốc)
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

  // Điều khiển bởi scroll % (0..1)
  progress(p) {
    this.tl.progress(p)
  }

  // Map counter.var -> scrollTop (0..countMax)
  updateTL = () => {
    let v = this.counter.var
    if (this.counter.var < 0) v = 0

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
        this.headerLogo.classList.add('is-hide')
      }
    } else if (!this.isShowLogo) {
      this.isShowLogo = true
      this.headerLogo.classList.remove('is-hide')
    }
  }

  hideButton(p) {
    if (p < 0.88) {
      if (this.isHideButton) {
        this.isHideButton = false
        this.scrollButton.classList.remove('is-hide')
      }
    } else if (!this.isHideButton) {
      this.isHideButton = true
      this.scrollButton.classList.add('is-hide')
    }
  }
}

// ===== WebGLManager: dựng scene + di chuyển camera theo scroll =====
class WebGLManager {
  constructor() {
    this.isDev = false

    this.mqM = CONFIG.mq.medium
    this.windowW = window.innerWidth

    // DOM
    this.wrap = document.getElementsByClassName('Map')[0]
    this.canvas = document.getElementById('canvas-bg')

    // Trạng thái
    this.cameraPos = { x: 0, y: 0, z: 0 }
    this.countMax = CONFIG.countMax
    this.scrollTop = 0
    this.progress = 0
    this.ease = CONFIG.ease

    this.vertices = [] // lookup cho camera theo từng bước
    this.isLoadedClouds = false
    this.alphaClouds = 0.5

    this.charas = []
    this.beams = []

    // Hook từ timeline
    const timelineHooks = {
      changeClouds: p => this.changeClouds(p),
      showSunlight: p => this.showSunlight(p),
    }
    this.timelineManager = new TimelineManager(timelineHooks)

    // bind
    this.resize = this.resize.bind(this)
    this.scroll = this.scroll.bind(this)
  }

  start() {
    this.initThree()
    this.initCamera()
    this.initObject()
  }

  // Tạo renderer, scene và tạo trajectory cho camera bằng SplineCurve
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

    if (!this.renderer) alert('Three.js khởi tạo thất bại')

    this.scene = new THREE.Scene()

    // Chuẩn bị đường cong theo các keyframe của camera
    const ptsXY = [],
      ptsZ = [],
      ptsMobZ = [],
      ptsRX = []
    for (let i = 0; i < CONFIG.__camera.pos.length; i++) {
      const p = CONFIG.__camera.pos[i]
      ptsXY.push(new THREE.Vector2(p.x, p.y))
      ptsZ.push(new THREE.Vector2(p.z, 0))
      ptsMobZ.push(new THREE.Vector2(p.mobZ, 0))
      ptsRX.push(new THREE.Vector2(p.rx, 0))
    }

    const curveXY = new THREE.SplineCurve(ptsXY)
    const curveZ = new THREE.SplineCurve(ptsZ)
    const curveMobZ = new THREE.SplineCurve(ptsMobZ)
    const curveRX = new THREE.SplineCurve(ptsRX)

    const XY = curveXY.getPoints(this.countMax - 1)
    const Z = curveZ.getPoints(this.countMax - 1)
    const MobZ = curveMobZ.getPoints(this.countMax - 1)
    const RX = curveRX.getPoints(this.countMax - 1)

    for (let i = 0; i < XY.length; i++) {
      const pc = { x: XY[i].x, y: XY[i].y, z: Z[i].x, rx: RX[i].x }
      const mob = { x: XY[i].x, y: XY[i].y, z: MobZ[i].x, rx: RX[i].x }
      this.vertices[i] = { pc, mob }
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

  // Nạp texture/ dựng các lớp: mây, ánh nắng, map, under, town, chara…
  initObject() {
    this.loadTexture(CONFIG.__cloud.textures, () => {
      this.isLoadedClouds = true
      this.canvas.classList.add('is-loaded')
    })

    this.setupCloud()
    this.setupSunlight()
    this.setupMap()
    this.setupUnderground()
    this.setupChara()

    this.loadTexture(CONFIG.__subChara.textures, () => {})
    this.setupSubChara()

    this.loadTexture(CONFIG.__town.textures, () => {})
    this.setupTown()

    this.scene.fog = new THREE.Fog(0xefe3fb, 1600, 2200)
  }

  loadTexture(dict, done) {
    const total = Object.keys(dict).length
    let loaded = 0
    for (const k in dict) {
      const url = dict[k]
      dict[k] = new THREE.TextureLoader().load(url, tex => {
        tex.minFilter = THREE.LinearFilter
        if (++loaded === total) done()
      })
    }
  }

  setupCloud() {
    for (let i = 0; i < CONFIG.__cloud.cloud.length; i++) {
      const def = CONFIG.__cloud.cloud[i]
      const tex = CONFIG.__cloud.textures[def.texture]

      const geo = new THREE.PlaneBufferGeometry(def.size.w, def.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: this.alphaClouds,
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
    const geo = new THREE.PlaneGeometry(
      CONFIG.under.size.w,
      CONFIG.under.size.h,
      1
    )
    const mat = new THREE.MeshBasicMaterial({
      color: CONFIG.under.color,
      side: THREE.DoubleSide,
    })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(
      CONFIG.under.pos.x,
      CONFIG.under.pos.y,
      CONFIG.under.pos.z
    )
    this.scene.add(mesh)
  }

  setupGround() {
    const g = new THREE.RingGeometry(
      CONFIG.ground.size.inR,
      CONFIG.ground.size.outR,
      CONFIG.ground.size.seg
    )
    const m = new THREE.MeshBasicMaterial({
      color: CONFIG.ground.color,
      side: THREE.DoubleSide,
    })
    const ring = new THREE.Mesh(g, m)
    ring.renderOrder = CONFIG.ground.renderOrder
    ring.position.set(
      CONFIG.ground.pos.x,
      CONFIG.ground.pos.y,
      CONFIG.ground.pos.z
    )
    this.scene.add(ring)
  }

  setupMap() {
    const tex = new THREE.TextureLoader().load(
      CONFIG.map[0].imgPath,
      () => this.setupGround(),
      undefined,
      () => this.setupGround()
    )
    tex.minFilter = THREE.LinearFilter

    const geo = new THREE.PlaneBufferGeometry(
      CONFIG.map[0].size.w,
      CONFIG.map[0].size.h,
      1
    )
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    const mesh = new THREE.Mesh(geo, mat)

    mesh.renderOrder = CONFIG.map.renderOrder
    mesh.position.set(
      CONFIG.map[0].pos.x,
      CONFIG.map[0].pos.y,
      CONFIG.map[0].pos.z
    )
    this.scene.add(mesh)
  }

  setupChara() {
    for (let i = 0; i < CONFIG.__chara.chara.length; i++) {
      const def = CONFIG.__chara.chara[i]
      const group = new THREE.Group()

      for (let p = 0; p < def.parts.length; p++) {
        const part = def.parts[p]
        const tex = new THREE.TextureLoader().load(part.img)
        tex.magFilter = THREE.LinearFilter
        tex.minFilter = THREE.LinearFilter

        const geo = new THREE.PlaneBufferGeometry(part.size.w, part.size.h, 1)
        const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
        const mesh = new THREE.Mesh(geo, mat)

        mesh.name = part.type // "fluctuate" | "rotate" | "stop"
        mesh.renderOrder = part.renderOrder
        mesh.position.set(part.pos.x, part.pos.y, part.pos.z)

        group.add(mesh)
      }

      group.renderOrder = def.renderOrder
      group.position.set(def.pos.x, def.pos.y, def.pos.z)

      this.charas[i] = group
      this.scene.add(group)
    }
  }

  setupSubChara() {
    for (let i = 0; i < CONFIG.__subChara.subChara.length; i++) {
      const def = CONFIG.__subChara.subChara[i]
      const tex = CONFIG.__subChara.textures[def.texture]

      const geo = new THREE.PlaneBufferGeometry(def.size.w, def.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      const mesh = new THREE.Mesh(geo, mat)

      mesh.renderOrder = def.renderOrder
      mesh.position.set(def.pos.x, def.pos.y, def.pos.z)
      this.scene.add(mesh)
    }
  }

  setupTown() {
    for (let i = 0; i < CONFIG.__town.town.length; i++) {
      const def = CONFIG.__town.town[i]
      const group = new THREE.Group()

      const tex = CONFIG.__town.textures[def.texture]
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

  // Đổi màu mây + đẩy tia nắng ra xa để thành “buổi chiều”
  changeClouds(p) {
    if (p < 0.79) {
      if (this.isCloudColor) {
        this.isCloudColor = false
        this.wrap.classList.remove('is-evening')
        for (const c of CONFIG.__cloud.cloud)
          c.mesh.material.color.setHex(0xffffff)
        for (let i = 0; i < this.beams.length; i++)
          this.beams[i].position.z = CONFIG.__sunlight.beam[i].pos.z
        this.scene.fog.color.setHex(0xefe3fb)
      }
    } else if (!this.isCloudColor) {
      this.isCloudColor = true
      this.wrap.classList.add('is-evening')

      for (const c of CONFIG.__cloud.cloud) {
        const tint = c.colorType === 2 ? 0xff00ed : 0xfdf0e1 // giữ đúng mã từ bundle
        c.mesh.material.color.setHex(tint)
      }
      for (let i = 0; i < this.beams.length; i++)
        this.beams[i].position.z = CONFIG.__sunlight.beam[i].pos.z + 10000

      this.scene.fog.color.setHex(0xfef1b7)
    }
  }

  // Scale X tia nắng theo p để “fade in/out” khi mới vào
  showSunlight(p) {
    if (p < 0.1) {
      const a = 10 * p
      const b = 1 - 10 * p
      for (let i = 0; i < this.beams.length; i++) {
        let scale = i % 2 === 0 ? a : b
        if (scale < 1e-4) scale = 1e-4
        this.beams[i].scale.x = scale
      }
    }
  }

  getScrollTop() {
    this.scrollTop = this.timelineManager.getScrollTop()
  }

  // Nhận pixel scroll, quy về 0..1 rồi đẩy vào timeline
  scroll(y) {
    let top = y
    if (top < 0) top = 0
    const progress = top / (document.body.offsetHeight - window.innerHeight)
    this.timelineManager.progress(progress)
  }

  // Mỗi frame: cập nhật camera theo progress nội suy, render
  render() {
    // update chara animation nhỏ (fluctuate/rotate)
    for (let i = 0; i < this.charas.length; i++) {
      const group = this.charas[i]
      const len = group.children.length
      for (let j = 0; j < len; j++) {
        const mesh = group.children[j]
        if (mesh.name === 'fluctuate') {
          const part = CONFIG.__chara.chara[i].parts[j]
          part.degree += 0.025
          const t = part.degree
          mesh.position.x = part.degreeX * Math.cos(t) + part.pos.x
          mesh.position.y = part.degreeY * Math.sin(t) + part.pos.y
        } else if (mesh.name === 'rotate') {
          const part = CONFIG.__chara.chara[i].parts[j]
          part.degree += part.deltaDegree
          mesh.rotation.z = -(Math.PI / 2) * part.degree
        }
      }
    }

    // đồng bộ camera theo timeline
    this.getScrollTop()
    if (!this._initialized) {
      this._initialized = true
      this.progress = this.scrollTop
    }
    this.progress += (this.scrollTop - this.progress) * this.ease

    let idx = Math.floor(this.progress)
    if (idx >= this.countMax) idx = this.countMax - 1

    const useMob = this.windowW < this.mqM
    const key = useMob ? 'mob' : 'pc'

    const v = this.vertices[idx][key]
    this.camera.position.set(v.x, v.y, v.z)
    this.camera.rotation.x = this.vertices[idx].pc.rx

    this.renderer.render(this.scene, this.camera)
  }

  resize() {
    this.windowW = window.innerWidth
    this.camera.aspect = this.wrap.clientWidth / this.wrap.clientHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.wrap.clientWidth, this.wrap.clientHeight)
  }

  // Khởi tạo tia nắng sau khi textures sẵn
  setupSunlight() {
    for (let i = 0; i < CONFIG.__sunlight.beam.length; i++) {
      const def = CONFIG.__sunlight.beam[i]
      const geo = new THREE.PlaneGeometry(def.size.w, def.size.h, 1)
      const mat = new THREE.MeshBasicMaterial({
        color: CONFIG.__sunlight.color1,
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

// ===== Parallax cho text/ảnh overlay (opacity theo vị trí viewport) =====
class ParallaxItemController {
  constructor(el) {
    this.target = el
    this.scrollHandle = _.throttle(this.throttled.bind(this), 33)
  }
  throttled() {
    this.scrollCheck()
  }
  scrollCheck() {
    // f()(el, { position: .9, showOnly: true, verticalOnly: true }) => tỷ lệ hiển thị 0..1
    const ratio =
      1 -
      inViewport(this.target, {
        position: 0.9,
        showOnly: true,
        verticalOnly: true,
      }) -
      0.1
    const opacity = ratio <= 0 ? 0 : ratio <= 0.2 ? 5 * ratio : 1
    this.target.style.opacity = opacity
  }
  scroll() {
    this.scrollHandle()
  }
  resize() {
    this.throttled()
  }
}

class ParallaxManager {
  constructor() {
    this.targets = document.getElementsByClassName('js-parallaxItem')
    this.items = []
    _.forEach(this.targets, el =>
      this.items.push(new ParallaxItemController(el))
    )
    this.resize()
  }
  scroll() {
    for (const it of this.items) it.scroll()
  }
  resize() {
    for (const it of this.items) it.resize()
  }
}

// ===== Ứng dụng trang chủ: gắn event, vòng lặp RAF, đồng bộ scroll =====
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
    this.scenes = Array.from(this.sceneDom)
    this.currentID = 0
    this.offsetTops = []
    this.windowH = window.innerHeight
  }

  start() {
    this.getOffsetTop()
    this.webglManager.start()
    this.eventAttach()
    this.startRaf()
    this.showLogo()
  }

  showLogo() {
    this.logo.classList.add('is-show')
  }

  eventAttach() {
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

  startRaf() {
    if (!this._running) {
      this._running = true
      this._raf = requestAnimationFrame(this.loop)
    }
  }

  stopRaf() {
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

  // Tính ranh giới các “cảnh” để điều khiển nút next-section
  scrollCheck(y) {
    for (let i = 0; i < this.offsetTops.length; i++) {
      if (y <= this.offsetTops[i]) {
        this.currentID = i
        return
      }
    }
  }

  getOffsetTop() {
    const tops = this.scenes.map(
      el => el.getBoundingClientRect().top + window.pageYOffset
    )
    this.offsetTops = []
    for (let i = 0; i < tops.length - 1; i++) {
      const edge = tops[i + 1] - 0.1 * this.windowH
      this.offsetTops.push(edge)
    }
    this.offsetTops.push(document.body.offsetHeight)
  }

  // Nút mũi tên: GSAP ScrollTo tới section tiếp theo
  setupBtnScroll() {
    const btn = document.getElementsByClassName('HomeContents__scrollButton')[0]
    btn.addEventListener('click', e => {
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

// Khởi động app (y hệt bundle “new z.a; const P = () => new O”)
;(function boot() {
  new HomeApp().start()
})()
