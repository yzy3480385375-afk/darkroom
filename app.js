(() => {
  'use strict';

  /* =========================================================================
   * 1. BILINGUAL I18N DICTIONARY (简体中文 / 한국어)
   * ========================================================================= */
  const I18N = {
    zh: {
      appName: '照片暗房',
      launchSub: '光影与色调的静谧空间',
      welcomeDesc: '选一张照片，调整它的光线和色调。',
      login: '登录',
      createAccount: '创建账户',
      email: '邮箱',
      password: '密码',
      passPlaceholder: '输入密码',
      forgotPass: '忘记密码?',
      or: '或',
      demoLogin: '使用演示账户登录',
      demoHint: '本次预览结束后，演示账户会重置。',
      authLoginTitle: '邮箱登录',
      authLoginSub: '第一次使用？请先创建账户。',
      authRegTitle: '创建账户',
      authRegSub: '注册后可云端同步修图偏好与预设。',
      authRegBtn: '注册并进入',
      authHasAccount: '已有账户？去登录',
      authForgotTitle: '重置密码',
      authForgotSub: '输入注册邮箱，我们将发送重置链接。',
      authForgotBtn: '发送重置邮件',
      authBackLogin: '返回登录',
      authResetSent: '已发送重置邮件至该邮箱',
      authErrTitle: '请补全登录信息',
      authErrBoth: '邮箱与密码均不能为空，请轻点缺失字段完成输入。',
      authErrEmail: '请输入有效的邮箱地址后再试。',
      authErrPass: '密码不能为空，请输入至少 1 位密码。',
      goFill: '去填写',
      manage: '管理',
      done: '完成',
      myAlbum: '我的相册',
      recentEdit: '最近编辑',
      continueEditArrow: '继续编辑 →',
      byTime: '按时间',
      addPhoto: '添加照片',
      takePhoto: '拍照',
      cancel: '取消',
      apply: '应用',
      reset: '复位',
      save: '保存',
      confirm: '确定',
      close: '关闭',
      nextStep: '下一步',
      gotIt: '知道了',
      deleteSelected: '删除所选',
      switchSample: '切换样片',
      liveCamPill: '实景 · 样片',
      connectingCam: '连接相机中…',
      original: '原片',
      holdCompare: '查看原片',
      photoStyles: '照片样式',
      favTools: '常用工具',
      allTools: '全部工具',
      collapseTools: '收起常用',
      customizeArrow: '自定义',
      customizeLabel: '自定义',
      pickSysPhoto: '从手机相册选取照片',
      connectSysCam: '接入手机实景相机',
      liveCamActive: '正在使用手机实景相机（点击重连）',
      camPermDeniedToast: '相机权限未开启，已切换为演示样片',
      camUnavailableToast: '未检测到可用摄像头，已显示演示样片',
      camLiveConnectedToast: '已接入手机实景相机',
      exportSettings: '导出设置',
      origKept: '原始底片会保留',
      size: '尺寸',
      format: '格式',
      quality: '画质',
      exportPhoto: '导出图片',
      exporting: '正在导出',
      exportedDone: '✓ 已保存',
      savedToAlbum: '已保存',
      outSize: '输出尺寸',
      fileFormat: '文件格式',
      jpgQuality: 'JPG 图像质量',
      continueEdit: '继续编辑',
      backHome: '回到主页',
      saveToPhone: '保存到手机相册',
      saveSuccessToast: '已保存到手机相册',
      downloadStartToast: '已开始下载成片，可在相册/文件中查看',
      customFavTools: '自定义常用工具',
      interfaceLang: '界面语言',
      langShort: '中文',
      langFull: '中文 · 한국어',
      replacePhoto: '更换照片',
      deletePhoto: '删除照片',
      pickPhotoTitle: '选择照片导入',
      camSampleTitle: '选择取景照片',
      filmPreset: '拍摄预设',
      filmTc1: '温暖负片',
      filmOrig: '原相',
      filmOrigDesc: '自然还原',
      filmBw: '黑白',
      filmBwDesc: '高反差银盐',
      filmCcDesc: '经典正片',
      filmNcDesc: '经典负片',
      filmP400Desc: '柔和人像',
      filmC800Desc: '霓虹夜景',
      filmGoldDesc: '复古暖阳',
      filmM200Desc: '柔和灰调',
      camSettings: '拍摄设置',
      gridShort: '九宫格',
      levelShort: '水平仪',
      flashLabel: '闪光灯',
      proModeLabel: '专业模式',
      gridLine: '九宫格参考线',
      levelLine: '水平仪参考线',
      keepRaw: '保留 RAW 原片',
      wheelDirNatural: '滚轮方向：跟手拉刻度（左拉增曝）',
      wheelDirDirect: '滚轮方向：顺向直推（右滑增曝）',
      accountSettings: '账户与设置',
      curAccount: '当前账户',
      signOut: '退出登录',
      deleteAccount: '删除账户',
      delPhotoTitle: '删除这张照片？',
      delPhotoDesc: '删除后将从我的相册移除，无法撤销。',
      confirmDel: '确认删除',
      customLongEdge: '自定义长边像素',
      customSizeDesc: '请输入 64 ~ 4096 之间的长边像素值。',
      customSizeErr: '请输入 64 ~ 4096 之间的有效数字。',
      toolAuto: '自动',
      toolAdjust: '调整',
      toolLocal: '局部',
      rotateTool:'旋转',toolWb: '白平衡',
      toolCrop: '剪裁',
      toolHeal: '修复',
      localHint: '拖动照片上的虚线圈定位光照区域',
      wbHint: '向左偏冷青 · 0 为原片 · 向右偏暖黄',
      healHint: '轻点上方照片任意瑕疵点即可取样修复',
      tabStyles: '样式',
      tabTools: '工具',
      tabExport: '导出',
      unedited: '未调整',
      edited: '已编辑',
      autoOnToast: '已启用智能光影优化',
      autoOffToast: '已关闭智能优化',
      savedToolsToast: '已更新常用工具栏',
      capturedToast: '已保存到相册 · 点左下角缩略图可立即修图',
      deletedToast: '已从相册删除',
      signedOutToast: '已退出登录',
      deletedAccToast: '演示账户已重置并退出',
      lastPhotoToast: '相册至少保留 1 张照片',
      sizeOrig: '原始尺寸',
      size2048: '2048 px',
      size1080: '1080 px',
      sizeCustom: '自定义长边…',
      qual100: '原始 100%',
      qual95: '高 · 95%',
      qual85: '标准 85%',
      qual70: '较小文件 70%',
      healUnit: '处',
      countText: (n) => `${n} 张照片`,
      otherHeading: () => '照片列表',
      styleActiveLabel: (name, isDef) => (isDef ? `${name} · 默认` : `${name} · 已应用`),
      guideSteps: [
        { t: '修图导览 · 1/3', d: '点选任意照片进入工作台，底部「样式 / 工具 / 导出」支持原位切换，画面零跳动。' },
        { t: '修图导览 · 2/3', d: '所有曝光、基础调整与色温滚轮均支持按住自由拖动与物理惯性，双击滚轮可瞬间归零。' },
        { t: '修图导览 · 3/3', d: '按住照片或「查看原片」可零延迟查看原片，左右轻扫画面可快速切换相邻照片。' }
      ],
      styles: [
        { id: 'orig', name: '原图', filter: '' },
        { id: 'natural', name: '自然', filter: 'contrast(1.06) saturate(1.12) brightness(1.03)' },
        { id: 'warm', name: '暖调', filter: 'sepia(0.18) saturate(1.18) brightness(1.04) contrast(1.04)' },
        { id: 'film', name: '胶片', filter: 'contrast(1.12) saturate(0.92) sepia(0.14) brightness(0.99)' },
        { id: 'bw', name: '黑白', filter: 'grayscale(1) contrast(1.24) brightness(1.02)' },
        { id: 'cool', name: '清冷', filter: 'hue-rotate(-10deg) saturate(0.92) contrast(1.08) brightness(1.02)' }
      ],
      adjParams: [
        { id: 'bright', name: '亮度', desc: '向左压暗 · 0 为原片 · 向右提亮' },
        { id: 'contrast', name: '对比度', desc: '向左柔和 · 0 为原片 · 向右增强反差' },
        { id: 'hl', name: '高光', desc: '向左压回亮部细节 · 向右提亮高光' },
        { id: 'shadow', name: '阴影', desc: '向左加深暗部 · 向右拉亮阴影层次' },
        { id: 'sat', name: '饱和度', desc: '向左褪色低饱和 · 向右色彩更浓艳' }
      ],
      photoNames: ['窗边', '城市片段', '树荫下的小憩', '街角的色彩', '午后建筑', '渡轮时刻', '咖啡与光', '湖畔漫步', '日常物件'],
      camShotName: (n) => `暗房抓拍 ${n}`
    },
    ko: {
      appName: '포토 다크룸',
      launchSub: '빛과 색조를 다듬는 고요한 공간',
      welcomeDesc: '사진을 골라 빛과 색조를 섬세하게 조율하세요.',
      login: '로그인',
      createAccount: '계정 만들기',
      email: '이메일',
      password: '비밀번호',
      passPlaceholder: '비밀번호 입력',
      forgotPass: '비밀번호 찾기?',
      or: '또는',
      demoLogin: '데모 계정으로 로그인',
      demoHint: '데모 계정은 미리보기 종료 후 초기화됩니다.',
      authLoginTitle: '이메일 로그인',
      authLoginSub: '처음이시면 먼저 계정을 만들어 주세요.',
      authRegTitle: '계정 만들기',
      authRegSub: '가입 후 편집 설정과 프리셋을 저장할 수 있습니다.',
      authRegBtn: '가입하고 시작',
      authHasAccount: '이미 계정이 있나요? 로그인',
      authForgotTitle: '비밀번호 재설정',
      authForgotSub: '가입한 이메일로 재설정 링크를 보내드립니다.',
      authForgotBtn: '재설정 메일 보내기',
      authBackLogin: '로그인으로 돌아가기',
      authResetSent: '재설정 메일을 전송했습니다',
      authErrTitle: '로그인 정보를 입력하세요',
      authErrBoth: '이메일과 비밀번호를 모두 입력해야 합니다.',
      authErrEmail: '올바른 이메일 주소를 입력해 주세요.',
      authErrPass: '비밀번호를 입력해 주세요.',
      goFill: '입력하기',
      manage: '관리',
      done: '완료',
      myAlbum: '내 앨범',
      recentEdit: '최근 편집',
      continueEditArrow: '이어서 편집 ›',
      byTime: '시간순',
      addPhoto: '사진 추가',
      takePhoto: '촬영',
      cancel: '취소',
      apply: '적용',
      reset: '초기화',
      save: '저장',
      confirm: '확인',
      close: '닫기',
      nextStep: '다음',
      gotIt: '확인',
      deleteSelected: '선택 삭제',
      switchSample: '샘플 변경',
      liveCamPill: '실시간 · 샘플',
      connectingCam: '카메라 연결 중…',
      original: '원본',
      holdCompare: '길게 눌러 원본 비교',
      photoStyles: '사진 스타일',
      favTools: '자주 쓰는 도구',
      allTools: '전체 도구',
      collapseTools: '간단히 보기',
      customizeArrow: '편집',
      customizeLabel: '편집',
      pickSysPhoto: '기기 앨범에서 사진 선택',
      connectSysCam: '기기 실시간 카메라 연결',
      liveCamActive: '실시간 카메라 사용 중 (탭하여 재연결)',
      camPermDeniedToast: '카메라 권한이 거부되어 샘플을 표시합니다',
      camUnavailableToast: '사용 가능한 카메라가 없어 샘플을 표시합니다',
      camLiveConnectedToast: '기기 실시간 카메라가 연결되었습니다',
      exportSettings: '내보내기 설정',
      origKept: '원본 파일은 안전하게 보관됩니다',
      size: '크기',
      format: '포맷',
      quality: '화질',
      exportPhoto: '사진 내보내기',
      exporting: '내보내는 중',
      exportedDone: '✓ 저장 완료',
      savedToAlbum: '앨범에 저장됨',
      outSize: '출력 크기',
      fileFormat: '파일 형식',
      jpgQuality: 'JPG 화질',
      continueEdit: '이어서 편집',
      backHome: '홈으로',
      saveToPhone: '휴대폰 앨범에 저장',
      saveSuccessToast: '휴대폰 앨범에 저장되었습니다',
      downloadStartToast: '사진 다운로드를 시작했습니다',
      customFavTools: '자주 쓰는 도구 설정',
      interfaceLang: '언어 설정',
      langShort: '한국어',
      langFull: '한국어',
      replacePhoto: '사진 바꾸기',
      deletePhoto: '사진 삭제',
      pickPhotoTitle: '가져올 사진 선택',
      camSampleTitle: '샘플 사진 선택',
      filmPreset: '촬영 프리셋',
      filmTc1: '따뜻한 네거티브',
      filmOrig: '원본',
      filmOrigDesc: '자연스러운 색감',
      filmBw: '흑백',
      filmBwDesc: '고대비 실버',
      filmCcDesc: '클래식 크롬',
      filmNcDesc: '클래식 네거티브',
      filmP400Desc: '소프트 포트레이트',
      filmC800Desc: '네온 나이트',
      filmGoldDesc: '빈티지 골드',
      filmM200Desc: '소프트 모노',
      camSettings: '촬영 설정',
      gridShort: '격자',
      levelShort: '수평계',
      flashLabel: '플래시',
      proModeLabel: '프로 모드',
      gridLine: '격자 안내선',
      levelLine: '수평계',
      keepRaw: 'RAW 원본 보관',
      wheelDirNatural: '다이얼 방향: 눈금 당기기(왼쪽 +EV)',
      wheelDirDirect: '다이얼 방향: 정방향 밀기(오른쪽 +EV)',
      accountSettings: '계정 및 설정',
      curAccount: '현재 계정',
      signOut: '로그아웃',
      deleteAccount: '계정 삭제',
      delPhotoTitle: '이 사진을 삭제할까요?',
      delPhotoDesc: '삭제하면 내 앨범에서 제거되며 복구할 수 없습니다.',
      confirmDel: '삭제',
      customLongEdge: '사용자 지정 긴 변',
      customSizeDesc: '64 ~ 4096 사이의 픽셀 값을 입력하세요.',
      customSizeErr: '64 ~ 4096 사이의 올바른 숫자를 입력하세요.',
      toolAuto: '자동',
      toolAdjust: '조정',
      toolLocal: '부분',
      rotateTool:'회전',toolWb: '화이트밸런스',
      toolCrop: '자르기',
      toolHeal: '복구',
      localHint: '사진 위의 점선 원을 드래그해 조명 영역 지정',
      wbHint: '왼쪽 차가움 · 0 원본 · 오른쪽 따뜻함',
      healHint: '사진의 잡티를 탭하면 샘플링하여 복구합니다',
      tabStyles: '스타일',
      tabTools: '도구',
      tabExport: '내보내기',
      unedited: '조정 없음',
      edited: '편집됨',
      autoOnToast: '스마트 자동 보정 적용됨',
      autoOffToast: '자동 보정 해제됨',
      savedToolsToast: '자주 쓰는 도구가 저장되었습니다',
      capturedToast: '앨범에 저장됨 · 좌측 썸네일로 바로 편집',
      deletedToast: '앨범에서 삭제됨',
      signedOutToast: '로그아웃되었습니다',
      deletedAccToast: '데모 계정이 초기화되었습니다',
      lastPhotoToast: '앨범에는 최소 1장의 사진이 필요합니다',
      sizeOrig: '원본',
      size2048: '2048 px',
      size1080: '1080 px',
      sizeCustom: '직접 입력…',
      qual100: '원본 100%',
      qual95: '높음 95%',
      qual85: '표준 85%',
      qual70: '작은 파일 70%',
      healUnit: '곳',
      countText: (n) => `총 ${n}장`,
      otherHeading: () => '사진 목록',
      styleActiveLabel: (name, isDef) => (isDef ? `${name} · 기본` : `${name} · 적용됨`),
      guideSteps: [
        { t: '편집 가이드 · 1/3', d: '사진을 선택하면 하단 스타일/도구/내보내기가 화면 흔들림 없이 제자리에서 전환됩니다.' },
        { t: '편집 가이드 · 2/3', d: '노출·밝기·색온도 다이얼은 자유롭게 밀어 60fps 관성으로 조절하며, 더블 탭으로 즉시 0으로 복귀합니다.' },
        { t: '편집 가이드 · 3/3', d: '사진을 길게 누르면 원본을 즉시 비교하고, 좌우 스와이프로 다음 사진을 넘길 수 있습니다.' }
      ],
      styles: [
        { id: 'orig', name: '원본', filter: '' },
        { id: 'natural', name: '자연', filter: 'contrast(1.06) saturate(1.12) brightness(1.03)' },
        { id: 'warm', name: '따뜻함', filter: 'sepia(0.18) saturate(1.18) brightness(1.04) contrast(1.04)' },
        { id: 'film', name: '필름', filter: 'contrast(1.12) saturate(0.92) sepia(0.14) brightness(0.99)' },
        { id: 'bw', name: '흑백', filter: 'grayscale(1) contrast(1.24) brightness(1.02)' },
        { id: 'cool', name: '청량', filter: 'hue-rotate(-10deg) saturate(0.92) contrast(1.08) brightness(1.02)' }
      ],
      adjParams: [
        { id: 'bright', name: '밝기', desc: '왼쪽 어둡게 · 0 원본 · 오른쪽 밝게' },
        { id: 'contrast', name: '대비', desc: '왼쪽 부드럽게 · 0 원본 · 오른쪽 선명하게' },
        { id: 'hl', name: '하이라이트', desc: '왼쪽 밝은 영역 복원 · 오른쪽 강조' },
        { id: 'shadow', name: '그림자', desc: '왼쪽 어둡게 · 오른쪽 암부 디테일 확보' },
        { id: 'sat', name: '채도', desc: '왼쪽 차분하게 · 오른쪽 선명한 색감' }
      ],
      photoNames: ['창가', '도시의 조각', '그늘 아래 휴식', '거리의 색채', '오후의 건축', '페리의 순간', '커피와 빛', '호숫가 산책', '일상의 오브제'],
      camShotName: (n) => `다크룸 스냅 ${n}`
    }
  };

  /* =========================================================================
   * 2. SHARED 60FPS PHYSICAL ROLLING WHEEL CLASS
   * ========================================================================= */
  class RollingWheel {
    constructor(opts) {
      this.box = opts.box;
      this.track = opts.track;
      this.readout = opts.readout;
      this.min = opts.min;
      this.max = opts.max;
      this.step = opts.step;
      this.majorStep = opts.majorStep;
      this.subDivisions = opts.subDivisions || 1; // ticks between steps
      this.pxPerUnit = opts.pxPerUnit;
      this.defaultVal = opts.defaultVal !== undefined ? opts.defaultVal : 0;
      this.format = opts.format || ((v) => String(Math.round(v)));
      this.labelFormat = opts.labelFormat || null;
      this.showLabels = opts.showLabels !== false;
      this.getNaturalDir = opts.getNaturalDir || (() => true);
      this.onChange = opts.onChange || (() => {});
      this.onDragStart = opts.onDragStart || (() => {});
      this.onDragEnd = opts.onDragEnd || (() => {});

      this.value = this.defaultVal;
      this.dragging = false;
      this.pointerId = null;
      this.lastX = 0;
      this.lastT = 0;
      this.velocity = 0;
      this.rafId = 0;
      this.lastTapTime = 0;

      this.buildTicks();
      this.render();
      this.bindEvents();
    }

    reconfigure(cfg) {
      this.stopAnim();
      Object.assign(this, cfg);
      this.value = this.clamp(cfg.value !== undefined ? cfg.value : this.defaultVal);
      this.buildTicks();
      this.render();
    }

    clamp(v) {
      return Math.max(this.min, Math.min(this.max, v));
    }

    buildTicks() {
      this.track.innerHTML = '';
      const density=this.box.id==='evWheel'?3:1;
      const totalSteps = Math.round((this.max - this.min) / this.step)*density;
      const frag = document.createDocumentFragment();
      for (let i = 0; i <= totalSteps; i++) {
        const val = +(this.min + i * this.step/density).toFixed(4);
        const x = val * this.pxPerUnit;
        const isMajor = Math.abs(Math.round(val / this.majorStep) * this.majorStep - val) < 1e-3;
        const isThird = !isMajor && density>1 && !(i%density);

        const tick = document.createElement('div');
        tick.className = 'w-tick ' + (isMajor ? 'major' : (isThird ? 'third' : 'sub'));
        tick.style.left = `${x}px`;
        frag.appendChild(tick);

        if (this.showLabels && isMajor && this.labelFormat) {
          const text = this.labelFormat(val);
          if (text !== null && text !== '') {
            const lbl = document.createElement('div');
            lbl.className = 'w-lbl';
            lbl.style.left = `${x}px`;
            lbl.textContent = text;
            frag.appendChild(lbl);
          }
        }
      }
      this.track.appendChild(frag);
    }

    setValue(v, emit = true) {
      this.stopAnim();
      this.value = this.clamp(v);
      this.render();
      if (emit) this.onChange(this.value, false);
    }

    animateTo(target, emit = true) {
      this.stopAnim();
      const clamped = this.clamp(target);
      const stepFrame = () => {
        const diff = clamped - this.value;
        if (reduced.matches || Math.abs(diff) < this.step * 0.03) {
          this.value = clamped;
          this.render();
          if (emit) this.onChange(this.value, false);
          this.rafId = 0;
          return;
        }
        this.value += diff * 0.24;
        this.render();
        if (emit) this.onChange(this.value, true);
        this.rafId = requestAnimationFrame(stepFrame);
      };
      this.rafId = requestAnimationFrame(stepFrame);
    }

    stopAnim() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }

    render() {
      const tx = -this.value * this.pxPerUnit;
      this.track.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;
      if (this.readout) {
        this.readout.textContent = this.format(this.value);
      }
      const isNonZero = Math.abs(this.value - this.defaultVal) > this.step * 0.15;
      this.box.classList.toggle('nonzero', isNonZero);
    }

    bindEvents() {
      this.box.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.stopAnim();
        this.dragging = true;
        this.pointerId = e.pointerId;
        this.lastX = e.clientX;
        this.lastT = performance.now();
        this.velocity = 0;
        this.box.classList.add('dragging');
        try { this.box.setPointerCapture(e.pointerId); } catch (_) {}
        this.onDragStart();

        const now = performance.now();
        if (this.lastTapTime && now - this.lastTapTime < delay12(47)) {
          this.dragging = false;
          this.box.classList.remove('dragging');
          this.animateTo(this.defaultVal, true);
          this.onDragEnd();
          this.lastTapTime = 0;
          return;
        }
        this.lastTapTime = now;
      });

      this.box.addEventListener('pointermove', (e) => {
        if (!this.dragging || e.pointerId !== this.pointerId) return;
        const dx = (e.clientX - this.lastX)/scale12;
        const now = performance.now();
        const dt = Math.max(4, now - this.lastT);
        const dir = this.getNaturalDir() ? -1 : 1;
        let dv = (dx * dir) / this.pxPerUnit;

        // Rubber band at boundaries
        if ((this.value <= this.min && dv < 0) || (this.value >= this.max && dv > 0)) {
          dv *= 0.22;
        }

        this.lastTapTime=0;this.value = Math.max(this.min - this.step * 1.4, Math.min(this.max + this.step * 1.4, this.value + dv));
        this.velocity = this.velocity * 0.65 + (dv / dt) * 0.35; // units/ms
        this.lastX = e.clientX;
        this.lastT = now;

        this.render();
        this.onChange(this.clamp(this.value), true);
      });

      const finishDrag = (e) => {
        if (!this.dragging || (e.pointerId !== undefined && e.pointerId !== this.pointerId)) return;
        this.dragging = false;
        this.box.classList.remove('dragging');
        try { this.box.releasePointerCapture(this.pointerId); } catch (_) {}
        if(reduced.matches)this.setValue(this.clamp(Math.round(this.value/this.step)*this.step));else this.startInertia();
      };

      this.box.addEventListener('pointerup', finishDrag);
      this.box.addEventListener('pointercancel', finishDrag);

      // Trackpad horizontal/vertical wheel support
      this.box.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.stopAnim();
        const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        const dir = this.getNaturalDir() ? 1 : -1;
        const dv = (raw * 0.45 * dir) / this.pxPerUnit;
        this.value = this.clamp(this.value + dv);
        this.render();
        this.onChange(this.value, true); clearTimeout(this.scrollTimer);this.scrollTimer=setTimeout(()=>this.animateTo(Math.round(this.value/this.step)*this.step),100);
      }, { passive: false });
    }

    startInertia() {
      let vel = this.velocity * 16;
      const stepFrame = () => {
        if (this.value < this.min || this.value > this.max) {
          const edge = this.clamp(this.value);
          this.value += (edge - this.value) * 0.32;
          vel *= 0.5;
          if (Math.abs(this.value - edge) < this.step * 0.04) {
            this.value = edge;
            this.render();
            this.onChange(this.value, false);
            this.onDragEnd();
            this.rafId = 0;
            return;
          }
        } else if (Math.abs(vel) > this.step * 0.04) {
          this.value += vel;
          vel *= 0.9;
        } else {
          // Soft snap to nearest step
          const snapped = this.clamp(Math.round(this.value / this.step) * this.step);
          this.value += (snapped - this.value) * 0.32;
          if (Math.abs(this.value - snapped) < this.step * 0.03) {
            this.value = snapped;
            this.render();
            this.onChange(this.value, false);
            this.onDragEnd();
            this.rafId = 0;
            return;
          }
        }
        this.render();
        this.onChange(this.clamp(this.value), true);
        this.rafId = requestAnimationFrame(stepFrame);
      };
      this.rafId = requestAnimationFrame(stepFrame);
    }
  }

  /* =========================================================================
   * 3. APPLICATION STATE
   * ========================================================================= */
  const $ = (id) => document.getElementById(id);

  function defaultEdits() {
    return {
      style: 'orig',
      auto: 0,
      bright: 0,
      contrast: 0,
      hl: 0,
      shadow: 0,
      sat: 0,
      localOn: false,
      localX: 52,
      localY: 46,
      localVal: 0,
      wb: 0,
      crop: 'orig',
      rotate: 0,
      heals: [],
      evOffset: 0,
      camFilm: '',
      focalZoom: 1,
      flipped: false
    };
  }

  function cloneEdits(e) {
    return {
      ...e,
      heals: e.heals.map((h) => ({ ...h }))
    };
  }

  function isEdited(e) {
    return (
      e.style !== 'orig' ||
      e.auto ||
      e.bright !== 0 ||
      e.contrast !== 0 ||
      e.hl !== 0 ||
      e.shadow !== 0 ||
      e.sat !== 0 ||
      (e.localOn && e.localVal !== 0) ||
      e.wb !== 0 ||
      e.crop !== 'orig' ||
      e.rotate !== 0 ||
      e.heals.length > 0 ||
      Math.abs(e.evOffset) > 0.05 ||
      !!e.camFilm
    );
  }

  const PHOTO_SRCS = [
    './room.jpg',
    './gallery.jpg',
    './cat.jpg',
    './art.jpg',
    './house.jpg',
    './ferry.jpg',
    './cafe.jpg',
    './lake.jpg',
    './case.jpg'
  ];

  const state = {
    lang: 'zh',
    screen: 'screen-launch',
    userEmail: 'demo@darkroom.app',
    authMode: 'login', // login | register | forgot
    passVisible: false,

    photos: Array.from({ length: 9 }, (_, i) => ({
      id: `p_${i}`,
      nameIndex: i,
      customShotNo: null,
      src: PHOTO_SRCS[i],
      edits: defaultEdits()
    })),
    activePhotoId: 'p_0',
    recentPhotoId: 'p_0',

    albumManage: false,
    selectedIds: new Set(),

    // Camera state
    cam: {
      sampleIdx: 0,
      ev: 0,
      flash: false,
      focalIdx: 0,
      focals: [24, 28, 35, 48],
      film: 'TC1',
      proOn: false,
      proParam: 'iso',
      isoIdx: 0,
      isoList: ['Auto', '100', '200', '400', '800', '1600', '3200'],
      ssIdx: 0,
      ssList: ['Auto', '1/2000', '1/1000', '1/500', '1/250', '1/125', '1/60', '1/30', '1/15', '1/8', '1/4'],
      focusIdx: 0,
      focusList: ['Auto', '0.3m', '0.5m', '0.8m', '1.2m', '2.0m', '5.0m', '∞'],
      grid: true,
      level: false,
      naturalWheel: true,
      raw: true,
      flipped: false,
      source: 'sample', // 'connecting' | 'live' | 'sample'
      facing: 'environment', // 'environment' | 'user'
      manualSample: false,
      levelAngle: 0,
      shotsCount: 0,
      lastCapturedId: null
    },

    // Editor state
    editor: {
      tab: '', // styles | tools | export
      subtool: null, // null | adjust | local | wb | crop | heal
      adjParam: 'bright',
      showAllTools: false,
      comparing: false,
      preSubSnapshot: null,
      undoStack: [],
      redoStack: [],
      toolOrder: ['auto', 'adjust', 'local', 'crop', 'heal','wb','rotate'],
      toolEnabled: { auto: true, adjust: true, local: true, wb: false, crop: true, heal: true, rotate:false }
    },

    // Export settings
    exp: {
      size: 'orig', // orig | 2048 | 1080 | custom
      customPx: 2400,
      fmt: 'JPG', // JPG | PNG | HEIC
      qual: '95', // 100 | 95 | 85 | 70
      running: false
    },

    guideStep: 0,
    pickerMode: 'add' // add | replace
  };

  const t = () => I18N[state.lang];

  function getPhotoById(id) {
    return state.photos.find((p) => p.id === id) || state.photos[0];
  }

  function getPhotoTitle(p) {
    if (p.customName) return p.customName;
    if (p.customShotNo !== null) return t().camShotName(p.customShotNo);
    return t().photoNames[p.nameIndex] || t().photoNames[0];
  }

  /* =========================================================================
   * 4. PHOTO CSS FILTER PIPELINE (shared by Camera, Editor, Album, Export)
   * ========================================================================= */
  const FILM_FILTERS = {
    TC1: ['contrast(1.06)', 'saturate(1.12)', 'sepia(0.14)'],
    '黑白': ['grayscale(1)', 'contrast(1.24)'],
    CC: ['contrast(1.14)', 'saturate(0.86)', 'sepia(0.08)', 'brightness(0.98)'],
    NC: ['contrast(1.18)', 'saturate(0.92)', 'hue-rotate(-6deg)', 'sepia(0.10)'],
    P400: ['contrast(0.96)', 'saturate(1.08)', 'sepia(0.12)', 'brightness(1.05)'],
    C800: ['contrast(1.16)', 'saturate(1.26)', 'hue-rotate(-14deg)', 'brightness(0.96)'],
    GOLD: ['contrast(1.05)', 'saturate(1.22)', 'sepia(0.24)', 'brightness(1.03)'],
    M200: ['grayscale(1)', 'contrast(0.96)', 'brightness(1.06)', 'sepia(0.08)']
  };

  function buildEditsFilter(e) {
    const parts = [];

    // Camera film base if captured from camera
    if (e.camFilm && FILM_FILTERS[e.camFilm]) {
      parts.push(...FILM_FILTERS[e.camFilm]);
    }

    // Style preset
    const styleDef = I18N.zh.styles.find((s) => s.id === e.style);
    if (styleDef && styleDef.filter) parts.push(styleDef.filter);

    // Auto enhance
    const autoB = (e.auto/78)*0.05;
    const autoC = (e.auto/78)*0.1;
    const autoS = (e.auto/78)*0.12;

    // EV offset from camera capture
    const evMult = Math.pow(2, (e.evOffset || 0) * 0.28);

    // Brightness + Highlights + Shadows + WB
    const bright = Math.max(0.28, Math.min(2.15, (1 + e.bright * 0.0065 + e.hl * 0.0022 + e.shadow * 0.0024 + autoB) * evMult));
    const contrast = Math.max(0.4, Math.min(1.9, 1 + e.contrast * 0.0065 - e.shadow * 0.0022 + e.hl * 0.0018 + autoC));
    const sat = Math.max(0, Math.min(2.2, 1 + e.sat * 0.0085 + autoS));

    if (Math.abs(bright - 1) > 0.005) parts.push(`brightness(${bright.toFixed(3)})`);
    if (Math.abs(contrast - 1) > 0.005) parts.push(`contrast(${contrast.toFixed(3)})`);
    if (Math.abs(sat - 1) > 0.005) parts.push(`saturate(${sat.toFixed(3)})`);

    // White Balance (-100 cool cyan .. +100 warm amber)
    if (e.wb > 0) {
      parts.push(`sepia(${(e.wb * 0.0038).toFixed(3)})`);
      parts.push(`saturate(${(1 + e.wb * 0.0025).toFixed(3)})`);
    } else if (e.wb < 0) {
      parts.push(`hue-rotate(${(e.wb * 0.16).toFixed(1)}deg)`);
      parts.push(`saturate(${(1 - e.wb * 0.0012).toFixed(3)})`);
    }

    return parts.join(' ');
  }

  function applyLocalOverlay(el, e, show = true) {
    if (!show || !e.localOn || e.localVal === 0) {
      el.style.opacity = '0';
      return;
    }
    const v = e.localVal;
    const isLight = v > 0;
    const alpha = Math.min(0.68, Math.abs(v) / 85);
    el.style.mixBlendMode = isLight ? 'screen' : 'multiply';
    el.style.background = isLight
      ? `radial-gradient(circle at ${e.localX}% ${e.localY}%, rgba(255,244,214,${alpha.toFixed(2)}) 0%, rgba(255,244,214,${(alpha * 0.35).toFixed(2)}) 34%, transparent 66%)`
      : `radial-gradient(circle at ${e.localX}% ${e.localY}%, rgba(0,0,0,${alpha.toFixed(2)}) 0%, rgba(0,0,0,${(alpha * 0.35).toFixed(2)}) 34%, transparent 66%)`;
    el.style.opacity = '1';
  }

  /* =========================================================================
   * 5. NAVIGATION, OVERLAYS & TOAST
   * ========================================================================= */
  let toastTimer = 0;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1500);
  }

  function closeOverlays() {
    $('backdrop').classList.remove('open');
    document.querySelectorAll('.sheet.open, .popover.open, .modal.open').forEach((el) => {
      el.classList.remove('open');
      if(el.classList.contains('sheet'))el.style.setProperty('--duration',duration(el.id==='sheetPicker'?124:el.id==='sheetFilm'?123:36,3)+'ms');
      if(el.id==='popLang')play(el,131,0,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.6)'}]);
    });
  }

  function openOverlay(el) {
    closeOverlays();
    $('backdrop').classList.add('open');
    el.classList.add('open'); overlayMotion(el);
  }

  function goScreen(id) {
    closeOverlays();
    hideKeys(); const old=state.screen;state.screen = id;
    if (old === 'screen-camera' && id !== 'screen-camera') stopLiveCamera();
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
    if(id==='screen-album') renderAlbum(); if(id!=='screen-camera')$('toast').classList.remove('show');
    if (id === 'screen-camera') {
      syncCamWheel();
      renderCamera();
      if (!liveStream && !state.cam.manualSample && state.cam.source !== 'connecting') {
        connectLiveCamera(false);
      }
    }
    if (id === 'screen-editor') renderEditorAll();
    if (id === 'screen-exported') renderExported();screenMotion(old,id);
  }

  /* =========================================================================
   * 6. I18N SYNC ACROSS ALL DOM NODES
   * ========================================================================= */
  function applyI18n() {
    const dict = t();
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'ko';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    const ko=state.lang==='ko';
    for(const [selector,zh,kr] of [
      ['#edDelete','删除','삭제'],['#customCancel','取消','취소'],['#moreOriginal','查看原片','원본 보기'],
      ['#permission h3','允许使用相机？','카메라 사용을 허용할까요?'],['#allowCam','允许使用相机','카메라 허용'],['#permission [data-close]','暂不使用','나중에'],
      ['#permission p','允许后，你可以取景、拍照并编辑照片。也可以直接从相册选择照片。','카메라로 촬영하거나 앨범에서 사진을 선택할 수 있습니다.'],
      ['#returnCam','返回相机','카메라로 돌아가기'],['#reviewEdit','编辑照片','사진 편집'],['#screen-review .nav-bar span','最近拍摄','최근 촬영'],
      ['#sheetPicker p','选择一张照片，进入编辑工作台。','편집할 사진 한 장을 선택하세요.'],['#sheetPicker .picker-back-btn','返回相册','앨범으로 돌아가기'],
      ['#btnSaveCustomSize','应用尺寸','크기 적용'],['#sub-auto h4','自动调整强度','자동 보정 강도'],
      ['#sub-auto small','负值柔化 · 0 原片 · 正值增强','음수 부드럽게 · 0 원본 · 양수 강화'],
      ['#sub-rotate small','每次旋转 90°，仍使用当前选择的照片','90°씩 회전하며 현재 선택한 사진에 적용됩니다'],
      ['#rotateClockwise','旋转 90°','90° 회전'],['#restoreAngle','恢复原始方向','원래 방향으로'],
      ['#demoNavTitle','手势演示','동작 시연'],
      ['#delAccTitle','删除这个账户？','이 계정을 삭제할까요?'],
      ['#delAccDesc','将立即删除本次演示中的账户信息。相册里的示例照片会保留。','현재 데모 계정 정보가 즉시 삭제됩니다. 샘플 사진은 유지됩니다.'],
      ['#deleteOK','删除账户','계정 삭제'],
      ['#screen-demo h1','长按对照原片','길게 눌러 원본 보기'],['#screen-demo h3','按住看原片，松开看效果','길게 눌러 원본 보기'],
      ['#screen-demo p:first-of-type','窗边　/　黑白样式','창가 / 흑백 스타일'],
      ['#screen-demo p:last-of-type','播放后，留意按住和松开时的画面。','누르고 뗄 때의 화면을 비교하세요.']
    ]) { const el = q(selector); if (el) el.textContent = ko ? kr : zh; }
    $('welcomeLangText').textContent = dict.langFull;
    $('moreLangVal').textContent = dict.langShort;
    $('accLangVal').textContent = dict.langShort+' ›';
    $('chkZh').style.display = state.lang === 'zh' ? '' : 'none';
    $('chkKo').style.display = state.lang === 'ko' ? '' : 'none';
    $('inputPass').placeholder = dict.passPlaceholder;
    $('customSizeErr').textContent = dict.customSizeErr;
    $('pickerTitle').textContent = state.pickerMode === 'camera' ? dict.camSampleTitle : dict.pickPhotoTitle;
    const padBtns = $('numericPad') ? $('numericPad').querySelectorAll('button') : [];
    if (padBtns.length === 12) {
      padBtns[9].textContent = ko ? '지우기' : '清空';
      padBtns[11].textContent = ko ? '⌫' : '退格';
    }

    syncAuthUI();
    renderAlbum();
    renderCamera();
    renderEditorAll();
    renderExportPills();
    if (state.screen === 'screen-exported') renderExported();
  }

  /* =========================================================================
   * 7. 01 LAUNCH -> 02 WELCOME -> 03 AUTH
   * ========================================================================= */
  let launchTimer;
  $('screen-launch').addEventListener('click', () => {
    clearTimeout(launchTimer);
    goScreen('screen-welcome');
  });

  $('btnWelcomeLang').addEventListener('click', () => openOverlay($('popLang')));

  document.querySelectorAll('#popLang .pop-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      closeOverlays();
      applyI18n();
    });
  });

  $('btnGoLogin').addEventListener('click', () => {
    state.authMode = 'login';
    syncAuthUI();
    goScreen('screen-auth');
  });

  $('btnGoRegister').addEventListener('click', () => {
    state.authMode = 'register';
    syncAuthUI();
    goScreen('screen-auth');
  });

  $('btnAuthBack').addEventListener('click', () => {
    if (['forgot','reset'].includes(state.authMode)) {
      state.authMode = 'login';
      syncAuthUI();
    } else {
      goScreen('screen-welcome');
    }
  });

  function syncAuthUI() {
    const dict = t();
    hideKeys();
    const reset=state.authMode==='reset';
    $('emailBox').hidden=reset;
    $('screen-auth').dataset.mode=state.authMode;
    play(document.querySelector('.auth-card'),142,4,[{opacity:.4,transform:'translateY(18px)'},{opacity:1,transform:'none'}]);
    $('emailBox').classList.remove('error');
    $('passBox').classList.remove('error');
    if(reset){
      $('authTitle').textContent='设置新密码';$('authSub').textContent='输入新密码后即可重新登录。';
      $('passBox').style.display='';$('inputPass').value='';$('btnAuthSubmit').textContent='保存新密码';
    }else if (state.authMode === 'login') {
      $('authTitle').textContent = dict.authLoginTitle;
      $('authSub').textContent = dict.authLoginSub;
      $('passBox').style.display = '';
      $('btnForgotLink').style.display = '';
      $('btnSwitchAuthMode').textContent = dict.createAccount;
      $('btnAuthSubmit').textContent = dict.login;
      $('demoWrap').style.display = '';
    } else if (state.authMode === 'register') {
      $('authTitle').textContent = dict.authRegTitle;
      $('authSub').textContent = dict.authRegSub;
      $('passBox').style.display = '';
      $('btnForgotLink').style.display = 'none';
      $('btnSwitchAuthMode').textContent = dict.authHasAccount;
      $('btnAuthSubmit').textContent = dict.authRegBtn;
      $('demoWrap').style.display = 'none';
    } else {
      $('authTitle').textContent = dict.authForgotTitle;
      $('authSub').textContent = dict.authForgotSub;
      $('passBox').style.display = 'none';
      $('btnForgotLink').style.display = 'none';
      $('btnSwitchAuthMode').textContent = dict.authBackLogin;
      $('btnAuthSubmit').textContent = dict.authForgotBtn;
      $('demoWrap').style.display = 'none';
    }
  }

  $('btnForgotLink').addEventListener('click', () => {
    state.authMode = 'forgot';
    syncAuthUI();
  });

  $('btnSwitchAuthMode').addEventListener('click', () => {
    state.authMode = state.authMode === 'login' ? 'register' : 'login';
    syncAuthUI();
  });

  $('inputEmail').addEventListener('input', () => {
    $('btnClearEmail').style.display = $('inputEmail').value ? 'flex' : 'none';
    $('emailBox').classList.remove('error');
  });

  $('inputPass').addEventListener('input', () => {
    $('passBox').classList.remove('error');
  });

  $('btnClearEmail').addEventListener('click', () => {
    $('inputEmail').value = '';
    $('btnClearEmail').style.display = 'none';
    $('inputEmail').focus();
  });

  $('btnToggleEye').addEventListener('click', () => {
    state.passVisible = !state.passVisible;
    $('inputPass').type = state.passVisible ? 'text' : 'password';
    $('eyeIcon').innerHTML = state.passVisible
      ? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
      : '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  });

  let missingFieldTarget = 'inputEmail';
  $('btnAuthSubmit').addEventListener('click', () => {
    const email = $('inputEmail').value.trim();
    const pass = $('inputPass').value.trim();
    const dict = t();

    if (state.authMode === 'forgot') {
      if (!email || !email.includes('@')) {
        $('emailBox').classList.add('error');
        $('authErrDesc').textContent = dict.authErrEmail;
        missingFieldTarget = 'inputEmail';
        openOverlay($('modalAuthErr'));
        return;
      }
      state.authMode='reset';syncAuthUI();
      return;
    }

    if(state.authMode==='reset'){if(!pass){$('passBox').classList.add('error');return} confirmState('密码已更新','screen-auth');return}
    if (!email && !pass) {
      $('emailBox').classList.add('error');
      $('passBox').classList.add('error');
      $('authErrDesc').textContent = dict.authErrBoth;
      missingFieldTarget = 'inputEmail';
      openOverlay($('modalAuthErr'));
      return;
    }
    if (!email || !email.includes('@')) {
      $('emailBox').classList.add('error');
      $('authErrDesc').textContent = dict.authErrEmail;
      missingFieldTarget = 'inputEmail';
      openOverlay($('modalAuthErr'));
      return;
    }
    if (!pass) {
      $('passBox').classList.add('error');
      $('authErrDesc').textContent = dict.authErrPass;
      missingFieldTarget = 'inputPass';
      openOverlay($('modalAuthErr'));
      return;
    }

    state.userEmail = email;
    $('accEmailDisplay').textContent = email; if(state.authMode==='register'){setTimeout(()=>{goScreen('screen-album');showToast(state.lang==='zh'?'账户已就绪':'계정 준비 완료')},delay12(139));return}
    goScreen('screen-album');
  });

  $('btnAuthErrOk').addEventListener('click', () => {
    closeOverlays();
    setTimeout(() => $(missingFieldTarget).focus(), 60);
  });

  $('btnDemoLogin').addEventListener('click', () => {
    state.userEmail = 'demo@darkroom.app';
    $('accEmailDisplay').textContent = state.userEmail;
    goScreen('screen-album');
  });

  /* =========================================================================
   * 8. 04 ALBUM (Hero + 3-Col Grid + Manage Multi-Delete + Picker + Account)
   * ========================================================================= */
  function openPhotoInEditor(photoId) {
    state.activePhotoId = photoId;
    state.recentPhotoId = photoId;
    state.editor.undoStack = [];
    state.editor.redoStack = [];
    state.editor.subtool = null;
    state.editor.tab = ''; state.editor.showAllTools=false;
    goScreen('screen-editor');
  }

  function renderAlbum() {
    const dict = t();
    if (!state.photos.length) return;
    if (!state.photos.some((p) => p.id === state.recentPhotoId)) {
      state.recentPhotoId = state.photos[0].id;
    }
    const heroPhoto = getPhotoById(state.recentPhotoId);
    const others = state.photos.filter((p) => p.id !== heroPhoto.id);

    $('albumCountText').textContent = dict.countText(state.photos.length);
    $('heroImg').src = heroPhoto.src;
    $('heroImg').style.filter = buildEditsFilter(heroPhoto.edits);
    const hz = heroPhoto.edits.focalZoom || 1;
    $('heroImg').style.transform = (hz > 1.001 || heroPhoto.edits.flipped)
      ? `scale(${(heroPhoto.edits.flipped ? -hz : hz).toFixed(3)}, ${hz.toFixed(3)})`
      : '';
    $('heroTitle').textContent = getPhotoTitle(heroPhoto);
    $('otherPhotosHeading').textContent = dict.otherHeading(others.length);document.querySelector('.section-bar span').textContent=state.lang==='zh'?`${others.length} 张照片`:`${others.length}장`;

    $('btnAlbumManage').textContent = state.albumManage ? dict.done : dict.manage;
    $('albumNormalDock').style.display = state.albumManage ? 'none' : 'flex';
    $('albumManageDock').style.display = state.albumManage ? 'flex' : 'none';

    const delCount = state.selectedIds.size;
    $('btnManageDelete').disabled = delCount === 0;
    $('btnManageDelete').textContent = `${dict.deleteSelected} (${delCount})`;

    const grid = $('albumGrid');
    grid.innerHTML = '';
    others.forEach((p) => {
      const tile = document.createElement('div');
      const isSel = state.selectedIds.has(p.id);
      tile.className = 'photo-tile' + (isSel ? ' selected' : '');

      const img = document.createElement('img');
      img.loading='lazy';img.src = p.src;
      img.alt = getPhotoTitle(p);
      img.style.filter = buildEditsFilter(p.edits);
      if ((p.edits.focalZoom && p.edits.focalZoom > 1.001) || p.edits.flipped) {
        const z = p.edits.focalZoom || 1;
        img.style.transform = `scale(${(p.edits.flipped ? -z : z).toFixed(3)}, ${z.toFixed(3)})`;
      }
      tile.appendChild(img);

      if (state.albumManage) {
        const chk = document.createElement('div');
        chk.className = 'tile-check';
        chk.textContent = isSel ? '✓' : '';
        tile.appendChild(chk);
      } else if (isEdited(p.edits)) {
        const dot = document.createElement('div');
        dot.className = 'tile-edited-dot';
        tile.appendChild(dot);
      }

      tile.addEventListener('click', () => {
        if (state.albumManage) {
          if (state.selectedIds.has(p.id)) state.selectedIds.delete(p.id);
          else state.selectedIds.add(p.id);
          renderAlbum();
        } else {
          openPhotoInEditor(p.id);
        }
      });

      grid.appendChild(tile);
    });
  }

  $('albumHeroCard').addEventListener('click', () => {
    if (state.albumManage) return;
    openPhotoInEditor(state.recentPhotoId);
  });

  $('btnAlbumManage').addEventListener('click', () => {
    state.albumManage = !state.albumManage;
    state.selectedIds.clear();
    renderAlbum();
  });

  $('btnManageCancel').addEventListener('click', () => {
    state.albumManage = false;
    state.selectedIds.clear();
    renderAlbum();
  });

  $('btnManageDelete').addEventListener('click', () => {
    if (!state.selectedIds.size) return;
    state.photos = state.photos.filter((p) => !state.selectedIds.has(p.id));
    state.selectedIds.clear();
    state.albumManage = false;
    renderAlbum();
    showToast(t().deletedToast);
  });

  function openPhotoPicker(mode) {
    state.pickerMode = mode; $('sheetPicker').classList.toggle('import',mode!=='camera');
    $('pickerTitle').textContent = mode === 'camera' ? t().camSampleTitle : t().pickPhotoTitle;
    if (mode === 'camera') {
      $('pickerSysActionText').textContent = state.cam.source === 'live' ? t().liveCamActive : t().connectSysCam;
      $('btnPickerSysAction').classList.toggle('live-active', state.cam.source === 'live');
    } else {
      $('pickerSysActionText').textContent = t().pickSysPhoto;
      $('btnPickerSysAction').classList.remove('live-active');
    }
    const grid = $('pickerGrid');
    grid.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      const tile = document.createElement('div');
      const isCamActive = mode === 'camera' && state.cam.source !== 'live' && (state.cam.sampleIdx % 9) === i;
      tile.className = 'photo-tile' + (isCamActive ? ' selected' : '');
      const img = document.createElement('img');
      img.loading='lazy';img.src = PHOTO_SRCS[i];
      img.alt = t().photoNames[i];
      tile.appendChild(img);

      tile.addEventListener('click', () => {
        closeOverlays();
        if (mode === 'camera') {
          state.cam.manualSample = true;
          stopLiveCamera();
          state.cam.source = 'sample';
          state.cam.sampleIdx = i;
          renderCamera();
          flashCamHud(t().photoNames[i]);
          return;
        }
        if (mode === 'replace') {
          const cur = getActivePhoto();
          if (cur) {
            cur.src = PHOTO_SRCS[i];
            cur.nameIndex = i;
            cur.customName = '';
            cur.customShotNo = null;
            cur.edits = defaultEdits();
            renderEditorAll();
            return;
          }
        }
        const existing = state.photos.find((p) => p.nameIndex === i && p.customShotNo === null && !p.customName);
        if (existing) {
          openPhotoInEditor(existing.id);
        } else {
          const newId = `p_imp_${Date.now()}`;
          state.photos.unshift({
            id: newId,
            nameIndex: i,
            customShotNo: null,
            src: PHOTO_SRCS[i],
            edits: defaultEdits()
          });
          openPhotoInEditor(newId);
        }
      });
      grid.appendChild(tile);
    }
    openOverlay($('sheetPicker'));
  }

  $('btnPickerSysAction').addEventListener('click', () => {
    if (state.pickerMode === 'camera') {
      closeOverlays();
      state.cam.manualSample = false;
      connectLiveCamera(true);
      return;
    }
    $('sysPhotoInput').value = '';
    $('sysPhotoInput').click();
  });

  $('sysPhotoInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const cleanName = (file.name || '').replace(/\.[^.]+$/, '') || (state.lang === 'zh' ? '导入照片' : '가져온 사진');
    closeOverlays();
    if (state.pickerMode === 'replace') {
      const cur = getActivePhoto();
      if (cur) {
        cur.src = url;
        cur.customName = cleanName;
        cur.customShotNo = null;
        cur.edits = defaultEdits();
        renderEditorAll();
        return;
      }
    }
    const newId = `p_sys_${Date.now()}`;
    state.photos.unshift({
      id: newId,
      nameIndex: 0,
      customName: cleanName,
      customShotNo: null,
      src: url,
      edits: defaultEdits()
    });
    openPhotoInEditor(newId);
  });

  $('btnAddPhoto').addEventListener('click', () => openPhotoPicker('add'));
  // Direct native OS camera authorization prompt via navigator.mediaDevices.getUserMedia on user tap!
  $('btnOpenCamera').addEventListener('click', () => {
    state.cam.manualSample = false;
    goScreen('screen-camera');
    connectLiveCamera(true);
  });

  // Account & Settings Sheet
  $('btnAccount').addEventListener('click', () => {
    $('accEmailDisplay').textContent = state.userEmail;
    openOverlay($('sheetAccount'));
  });

  $('accSwitchLang').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'ko' : 'zh';
    applyI18n();
  });

  $('accSignOut').addEventListener('click', () => {
    closeOverlays();
    showToast(t().signedOutToast);
    goScreen('screen-welcome');
  });

  $('accDelete').onclick=()=>openOverlay($('deleteAccount')); $('deleteOK').addEventListener('click', () => {
    closeOverlays();
    state.photos = Array.from({ length: 9 }, (_, i) => ({
      id: `p_${i}`,
      nameIndex: i,
      customShotNo: null,
      src: PHOTO_SRCS[i],
      edits: defaultEdits()
    }));
    state.activePhotoId = 'p_0';
    state.recentPhotoId = 'p_0';
    state.cam.shotsCount = 0;
    state.cam.lastCapturedId = null;
    confirmState('账户已删除','screen-album');
  });

  // 3-Step Interactive Guide Modal
  function openGuide(){
    state.guideStep=-1;renderGuideStep();openOverlay($('modalGuide'));
  }
  function renderGuideStep(){
    const zh=state.lang==='zh',i=state.guideStep;
    const labels=zh?[
      ['对照编辑前后','在编辑页按住照片查看原片，松手即可回到当前效果。'],
      ['打开修图工具','轻点底部「工具」展开常用项，再点一下即可收起。'],
      ['对照原片','按住照片查看原片，松开后回到当前效果。'],
      ['导出照片','轻点「导出」，确认尺寸、格式和质量后导出图片。']
    ]:[['편집 전후 비교','사진을 길게 누르면 원본을 볼 수 있습니다.'],['편집 도구 열기','하단의 도구를 눌러 자주 쓰는 도구를 확인하세요.'],['원본 보기','사진을 길게 누른 다음 손을 떼세요.'],['사진 내보내기','크기와 형식, 품질을 선택한 후 내보내세요.']];
    $('modalGuide').classList.toggle('intro',i<0);
    $('guideTitle').textContent=labels[i+1][0];$('guideDesc').textContent=labels[i+1][1];
    $('guideStep').textContent=i<0?'':(i+1)+' / 3 · '+(zh?'修图导览':'편집 가이드');
    $('btnGuideNext').textContent=i<0?(zh?'分步导览':'단계별 안내'):i===2?t().done:t().nextStep;
    $('tutorial').textContent=zh?'播放手势演示':'동작 시연';
    document.querySelectorAll('.dock-tab,#editorStage').forEach(el=>el.classList.remove('spot'));
    if(i>=0){
      q(['[data-tab="tools"]','#editorStage','[data-tab="export"]'][i]).classList.add('spot');
      play($('guideTitle'),79+i,2,[{opacity:0},{opacity:1}]);
    }
  }
  function exitGuide(){closeOverlays();document.querySelectorAll('.spot').forEach(n=>n.classList.remove('spot'))}
  $('btnAlbumGuide').addEventListener('click',openGuide);
  $('btnEdGuide').addEventListener('click',openGuide);
  $('backdrop').addEventListener('click',exitGuide);
  $('btnGuideNext').onclick=()=>{
    if(state.guideStep===2){exitGuide();return}
    if(state.guideStep===-1){openPhotoInEditor(state.recentPhotoId);openOverlay($('modalGuide'))}
    state.guideStep++;renderGuideStep();
  };

  /* =========================================================================
   * 9. 05 CAMERA (60fps EV Wheel + 60fps PRO Wheel + Real Shutter Capture!)
   * ========================================================================= */
  let camHudTimer = 0;
  function flashCamHud(text) {
    const hud = $('camHud');
    hud.textContent = text;
    hud.classList.add('show');
    clearTimeout(camHudTimer);
    camHudTimer = setTimeout(() => hud.classList.remove('show'), 950);
  }

  let liveStream = null;
  let camGen = 0;
  let preferredBackDeviceId = '';

  function pickMainBackCamera(devices) {
    const backs = devices.filter((d) => {
      if (d.kind !== 'videoinput' || !d.deviceId) return false;
      const lbl = (d.label || '').toLowerCase();
      if (!lbl) return false;
      if (/\b(front|user|selfie|前置)\b/.test(lbl)) return false;
      return /\b(back|rear|environment|后置)\b/.test(lbl);
    });
    if (!backs.length) return null;
    // Android Camera2 API guarantees camera ID 0 is the primary 1x main rear sensor.
    const cam0 = backs.find((d) => /\bcamera2?\s*0\b/i.test(d.label || ''));
    if (cam0) return cam0;
    const explicitMain = backs.find((d) => /\b(main|primary|standard|1x|主摄)\b/i.test(d.label || ''));
    if (explicitMain) return explicitMain;
    // Exclude telephoto / ultra-wide / macro / depth auxiliary lenses
    const nonAux = backs.find((d) => !/(tele|zoom|ultra|wide|macro|depth|bokeh|mono|ir|aux|0\.5|0\.6|2x|3x|5x|10x)/i.test(d.label || ''));
    return nonAux || backs[0];
  }

  function resetHardwareZoom(stream) {
    const track = stream?.getVideoTracks?.()?.[0];
    const caps = track?.getCapabilities?.();
    if (caps && caps.zoom && typeof caps.zoom.min === 'number' && typeof caps.zoom.max === 'number') {
      const targetZoom = (caps.zoom.min <= 1 && caps.zoom.max >= 1) ? 1 : caps.zoom.min;
      track.applyConstraints({ advanced: [{ zoom: targetZoom }] }).catch(() => {});
    }
  }

  function stopLiveCamera() {
    ++camGen;
    if (liveStream) {
      liveStream.getTracks().forEach((tr) => tr.stop());
      liveStream = null;
    }
    const vid = $('vfVideo');
    if (vid) {
      vid.pause();
      vid.srcObject = null;
    }
    if (state.cam.source === 'live' || state.cam.source === 'connecting') {
      state.cam.source = 'sample';
    }
  }

  async function connectLiveCamera(fromUserTap = false) {
    const ticket = ++camGen;
    if (liveStream) {
      liveStream.getTracks().forEach((tr) => tr.stop());
      liveStream = null;
    }
    const vid = $('vfVideo');
    if (vid) {
      vid.pause();
      vid.srcObject = null;
    }

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      state.cam.source = 'sample';
      renderCamera();
      if (fromUserTap) showToast(t().camUnavailableToast);
      return;
    }

    state.cam.source = 'connecting';
    renderCamera();

    try {
      const wantBack = state.cam.facing !== 'user';
      const baseVideo = wantBack && preferredBackDeviceId
        ? { deviceId: { exact: preferredBackDeviceId }, width: { ideal: 1920 }, height: { ideal: 1080 } }
        : { facingMode: { ideal: state.cam.facing }, width: { ideal: 1920 }, height: { ideal: 1080 } };

      let stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: baseVideo });
      if (ticket !== camGen || state.screen !== 'screen-camera') {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }

      // On multi-lens Android phones, ensure we are on the 1x primary rear camera (not 3x telephoto)
      if (wantBack && !preferredBackDeviceId && navigator.mediaDevices.enumerateDevices) {
        try {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const mainBack = pickMainBackCamera(devices);
          const curId = stream.getVideoTracks()[0]?.getSettings?.().deviceId || '';
          if (mainBack && mainBack.deviceId) {
            preferredBackDeviceId = mainBack.deviceId;
            if (curId && mainBack.deviceId !== curId) {
              stream.getTracks().forEach((tr) => tr.stop());
              stream = await navigator.mediaDevices.getUserMedia({
                audio: false,
                video: { deviceId: { exact: mainBack.deviceId }, width: { ideal: 1920 }, height: { ideal: 1080 } }
              });
              if (ticket !== camGen || state.screen !== 'screen-camera') {
                stream.getTracks().forEach((tr) => tr.stop());
                return;
              }
            }
          }
        } catch (_) {}
      }

      resetHardwareZoom(stream);
      liveStream = stream;
      const actualFacing = stream.getVideoTracks()[0]?.getSettings?.().facingMode;
      if (actualFacing === 'user' || actualFacing === 'environment') {
        state.cam.facing = actualFacing;
      }
      vid.srcObject = stream;
      await vid.play().catch(() => {});
      if (ticket !== camGen || state.screen !== 'screen-camera') {
        stopLiveCamera();
        return;
      }
      state.cam.source = 'live';
      state.cam.manualSample = false;
      renderCamera();
      if (fromUserTap) flashCamHud(state.lang === 'zh' ? '实景已连接' : '실시간 연결됨');
    } catch (err) {
      if (ticket !== camGen) return;
      if (preferredBackDeviceId) {
        preferredBackDeviceId = '';
        return connectLiveCamera(fromUserTap);
      }
      state.cam.source = 'sample';
      renderCamera();
      const denied = err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
      showToast(denied ? t().camPermDeniedToast : t().camUnavailableToast);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (liveStream || state.cam.source === 'connecting') stopLiveCamera();
    } else if (state.screen === 'screen-camera' && !state.cam.manualSample && !liveStream) {
      connectLiveCamera(false);
    }
  });
  window.addEventListener('pagehide', stopLiveCamera);

  // Real device orientation level sensor (when level reference line is enabled)
  window.addEventListener('deviceorientation', (e) => {
    if (!state.cam.level || state.screen !== 'screen-camera') return;
    if (Number.isFinite(e.gamma) && Number.isFinite(e.beta)) {
      const screenAngle = window.screen?.orientation?.angle ?? window.orientation ?? 0;
      const pitch = (e.beta * Math.PI) / 180;
      const roll = (e.gamma * Math.PI) / 180;
      const x = -Math.cos(pitch) * Math.sin(roll);
      const y = Math.sin(pitch);
      if (Math.hypot(x, y) > 0.08) {
        let angle = (Math.atan2(x, y) * 180) / Math.PI - screenAngle;
        angle = (((angle + 90) % 180) + 180) % 180 - 90;
        const aligned = Math.abs(angle) <= 1.2;
        $('levelLine').style.transform = `translate(-50%, -50%) rotate(${(aligned ? 0 : angle).toFixed(2)}deg)`;
        $('levelLine').style.background = aligned ? '#ffffff' : 'rgba(245, 185, 66, 0.88)';
      }
    }
  });

  function renderCamera() {
    const c = state.cam;
    const isLive = c.source === 'live';
    const vid = $('vfVideo');
    const photoEl = $('vfPhoto');
    const samplePhoto = {src:PHOTO_SRCS[c.sampleIdx]};
    if(photoEl.getAttribute('src')!==samplePhoto.src){photoEl.src = samplePhoto.src;if(!isLive)play(photoEl,34,4,[{opacity:.45},{opacity:1}])}
    vid.hidden = !isLive;
    photoEl.hidden = isLive;

    // Live optical zoom + flip + photographic EV / Film / Focus blur curve
    const zoom = c.focals[c.focalIdx] / 24;
    const mirrored = isLive ? c.facing === 'user' : c.flipped;
    const scaleX = mirrored ? -zoom : zoom;
    const xf = `scale(${scaleX.toFixed(3)}, ${zoom.toFixed(3)})`;
    photoEl.style.transform = xf;
    vid.style.transform = xf;

    const evMult = Math.pow(2, c.ev * 0.3);
    const isoBoost = c.isoIdx > 0 ? 1 + (c.isoIdx - 1) * 0.05 : 1;
    const ssBoost = c.ssIdx > 0 ? 1 + (c.ssIdx - 5) * 0.04 : 1;
    const flashBoost = c.flash ? 1.14 : 1;
    const totalB = Math.max(0.24, Math.min(2.3, evMult * isoBoost * ssBoost * flashBoost));
    const evContrast = 1 + (c.ev > 0 ? -c.ev * 0.03 : -c.ev * 0.02);

    const fParts = [];
    if (FILM_FILTERS[c.film]) fParts.push(...FILM_FILTERS[c.film]);
    fParts.push(`brightness(${totalB.toFixed(3)})`, `contrast(${evContrast.toFixed(3)})`);
    if (c.focusIdx > 0) {
      // Simulate shallow manual focus shift subtly
      const blurPx = c.focusIdx === 1 ? 1.8 : (c.focusIdx === 7 ? 0.6 : 0.35);
      fParts.push(`blur(${blurPx}px)`);
    }
    const filterCss = fParts.join(' ');
    photoEl.style.filter = filterCss;
    vid.style.filter = filterCss;

    // Top source status pill
    const dot = $('camSampleDot');
    if (dot) {
      dot.style.background = isLive ? '#30d158' : (c.source === 'connecting' ? '#f5b942' : '#e5e5ea');
    }
    $('camSampleText').textContent = isLive ? t().liveCamPill : (c.source === 'connecting' ? t().connectingCam : t().switchSample);

    // Top & controls sync
    $('proToggle').classList.toggle('on', c.proOn);
    $('proToggle').setAttribute('aria-checked', String(c.proOn));
    $('proBar').classList.toggle('show', c.proOn);
    $('vfGrid').classList.toggle('hidden', !c.grid);
    $('levelLine').classList.toggle('visible', c.level);
    $('swGrid').classList.toggle('on', c.grid);
    $('swLevel').classList.toggle('on', c.level);
    $('swFlash').classList.toggle('on', c.flash);
    $('swPro').classList.toggle('on', c.proOn);

    $('btnFlash').classList.toggle('active', c.flash);
    $('flashSlash').style.display = c.flash ? 'none' : '';
    $('btnFocal').textContent = String(c.focals[c.focalIdx]);

    const filmText = c.film === '原相' ? t().filmOrig : (c.film === '黑白' ? t().filmBw : c.film);
    $('camFilmLabel').textContent = filmText;
    document.querySelectorAll('#sheetFilm .film-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.film === c.film);
    });

    $('proIsoVal').textContent = String(c.isoList[c.isoIdx]);
    $('proSsVal').textContent = c.ssList[c.ssIdx];
    $('proFocusVal').textContent = c.focusList[c.focusIdx];

    // Thumb & shot count
    const thumbPhoto = c.lastCapturedId ? getPhotoById(c.lastCapturedId) : state.photos[0];
    if (thumbPhoto) {
      if($('camThumbImg').getAttribute('src')!==thumbPhoto.src)$('camThumbImg').src = thumbPhoto.src;
      $('camThumbImg').style.filter = buildEditsFilter(thumbPhoto.edits);
      const tz = thumbPhoto.edits.focalZoom || 1;
      $('camThumbImg').style.transform = `scale(${(thumbPhoto.edits.flipped ? -tz : tz).toFixed(3)}, ${tz.toFixed(3)})`;
    }
    $('shotBadge').textContent = String(c.shotsCount);
    $('shotBadge').classList.toggle('show', c.shotsCount > 0);
  }

  // Unified bottom 60fps Rolling Wheel: Normal mode = EV (-3..+3 EV), PRO mode = active param (ISO / SS / Focus)
  const evWheel = new RollingWheel({
    box: $('evWheel'),
    track: $('evTrack'),
    readout: $('evReadout'),
    min: -3,
    max: 3,
    step: 1 / 3,
    majorStep: 1,
    subDivisions: 1,
    pxPerUnit: 70,
    defaultVal: 0,
    getNaturalDir: () => state.cam.naturalWheel,
    format: (v) => {
      const c = state.cam;
      if (!c.proOn) {
        const r = Math.abs(v) < 0.05 ? 0 : v;
        return `${r > 0 ? '+' : ''}${r.toFixed(1)} EV`;
      }
      const idx = Math.round(v);
      if (c.proParam === 'iso') return `ISO ${c.isoList[Math.max(0, Math.min(c.isoList.length - 1, idx))]}`;
      if (c.proParam === 'ss') return `SS ${c.ssList[Math.max(0, Math.min(c.ssList.length - 1, idx))]}`;
      return `F ${c.focusList[Math.max(0, Math.min(c.focusList.length - 1, idx))]}`;
    },
    labelFormat: (v) => (v === 0 ? '' : (v > 0 ? `+${v}` : String(v))),
    onChange: (v, live) => {
      const c = state.cam;
      if (!c.proOn) {
        c.ev = v;
        renderCamera();
        if (live) {
          const r = Math.abs(v) < 0.05 ? 0 : v;
          flashCamHud(`${r > 0 ? '+' : ''}${r.toFixed(1)} EV`);
        }
        return;
      }
      const idx = Math.round(v);
      if (c.proParam === 'iso') {
        c.isoIdx = Math.max(0, Math.min(c.isoList.length - 1, idx));
        if (live) flashCamHud(`ISO ${c.isoList[c.isoIdx]}`);
      } else if (c.proParam === 'ss') {
        c.ssIdx = Math.max(0, Math.min(c.ssList.length - 1, idx));
        if (live) flashCamHud(`SS ${c.ssList[c.ssIdx]}`);
      } else {
        c.focusIdx = Math.max(0, Math.min(c.focusList.length - 1, idx));
        if (live) flashCamHud(`F ${c.focusList[c.focusIdx]}`);
      }
      renderCamera();
    }
  });

  function syncCamWheel() {
    const c = state.cam;
    document.querySelectorAll('.pro-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pro === c.proParam);
    });
    if (!c.proOn) {
      evWheel.reconfigure({
        min: -3,
        max: 3,
        step: 1 / 3,
        majorStep: 1,
        subDivisions: 1,
        pxPerUnit: 70,
        defaultVal: 0,
        showLabels: true,
        value: c.ev
      });
      return;
    }
    if (c.proParam === 'iso') {
      evWheel.reconfigure({
        min: 0,
        max: c.isoList.length - 1,
        step: 1,
        majorStep: 1,
        subDivisions: 1,
        pxPerUnit: 46,
        defaultVal: 0,
        showLabels: false,
        value: c.isoIdx
      });
    } else if (c.proParam === 'ss') {
      evWheel.reconfigure({
        min: 0,
        max: c.ssList.length - 1,
        step: 1,
        majorStep: 2,
        subDivisions: 1,
        pxPerUnit: 38,
        defaultVal: 0,
        showLabels: false,
        value: c.ssIdx
      });
    } else {
      evWheel.reconfigure({
        min: 0,
        max: c.focusList.length - 1,
        step: 1,
        majorStep: 2,
        subDivisions: 1,
        pxPerUnit: 42,
        defaultVal: 0,
        showLabels: false,
        value: c.focusIdx
      });
    }
  }

  // Single tap: select param & bind bottom wheel; Double tap: reset ONLY this param to Auto!
  const proChipTapTimes = { iso: 0, ss: 0, focus: 0 };
  document.querySelectorAll('.pro-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const param = btn.dataset.pro;
      const now = performance.now();
      const isDoubleTap = proChipTapTimes[param] && now - proChipTapTimes[param] < delay12(47);
      proChipTapTimes[param] = isDoubleTap ? 0 : now;

      state.cam.proParam = param;
      if (isDoubleTap) {
        if (param === 'iso') { state.cam.isoIdx = 0; flashCamHud('ISO Auto'); }
        else if (param === 'ss') { state.cam.ssIdx = 0; flashCamHud('SS Auto'); }
        else { state.cam.focusIdx = 0; flashCamHud('F Auto'); }
        syncCamWheel();
        evWheel.animateTo(0, false);
        renderCamera();
      } else {
        syncCamWheel();
      }
    });
  });

  $('btnCamBack').addEventListener('click', () => goScreen('screen-album'));
  $('proToggle').addEventListener('click', () => {
    state.cam.proOn = !state.cam.proOn;
    syncCamWheel();
    renderCamera();
  });

  $('btnCamSample').addEventListener('click', () => openPhotoPicker('camera'));

  $('btnFlash').addEventListener('click', () => {
    state.cam.flash = !state.cam.flash;
    renderCamera();
    flashCamHud(state.cam.flash ? 'Flash ON' : 'Flash OFF');
  });

  $('btnFocal').addEventListener('click', () => {
    state.cam.focalIdx = (state.cam.focalIdx + 1) % state.cam.focals.length;
    renderCamera();
    flashCamHud(`${state.cam.focals[state.cam.focalIdx]}mm`);
  });

  $('btnCamFlip').addEventListener('click', () => {
    if (state.cam.source === 'live') {
      state.cam.facing = state.cam.facing === 'user' ? 'environment' : 'user';
      flashCamHud(state.cam.facing === 'user' ? (state.lang === 'zh' ? '前置镜头' : '전면 카메라') : (state.lang === 'zh' ? '后置镜头' : '후면 카메라'));
      connectLiveCamera(true);
      return;
    }
    state.cam.flipped = !state.cam.flipped;
    renderCamera();
  });

  $('btnCamFilm').addEventListener('click', () => openOverlay($('sheetFilm')));
  document.querySelectorAll('#sheetFilm .film-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.cam.film = card.dataset.film;
      closeOverlays();
      renderCamera();
    });
  });

  $('btnCamSettings').addEventListener('click', () => openOverlay($('sheetCamSettings')));
  $('setRowGrid').addEventListener('click', () => { state.cam.grid = !state.cam.grid; renderCamera(); });
  $('setRowLevel').addEventListener('click', async () => {
    state.cam.level = !state.cam.level;
    if (!state.cam.level) {
      $('levelLine').style.transform = 'translate(-50%, -50%)';
      $('levelLine').style.background = '';
    } else if (typeof window.DeviceOrientationEvent !== 'undefined' && typeof window.DeviceOrientationEvent.requestPermission === 'function') {
      try { await window.DeviceOrientationEvent.requestPermission(); } catch (_) {}
    }
    renderCamera();
  });
  $('setRowFlash').addEventListener('click', () => { state.cam.flash = !state.cam.flash; renderCamera(); });
  $('setRowPro').addEventListener('click', () => {
    state.cam.proOn = !state.cam.proOn;
    syncCamWheel();
    renderCamera();
  });

  // Tap-to-focus on viewfinder
  let focusTimer = 0;
  $('viewfinder').addEventListener('click', (e) => {
    if (e.target.closest('#proBar')) return;
    const rect = $('viewfinder').getBoundingClientRect();
    const ring = $('focusRing');
    const fx = (e.clientX - rect.left) / scale12;
    const fy = (e.clientY - rect.top) / scale12;
    ring.style.left = `${fx}px`;
    ring.style.top = `${fy}px`;
    ring.classList.remove('active');
    void ring.offsetWidth;
    ring.classList.add('active');
    clearTimeout(focusTimer);
    focusTimer = setTimeout(() => ring.classList.remove('active'), 820);

    // Hardware tap-to-focus point of interest when live camera stream supports it
    const track = liveStream?.getVideoTracks?.()?.[0];
    if (track?.getCapabilities?.().pointsOfInterest && rect.width > 0 && rect.height > 0) {
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      track.applyConstraints({
        advanced: [{ pointsOfInterest: [{ x: state.cam.facing === 'user' ? 1 - nx : nx, y: ny }] }]
      }).catch(() => {});
    }
  });

  // Real Shutter: flash curtain + capture live camera frame (or sample photo) into Album!
  $('btnShutter').addEventListener('click', () => {
    const curtain = $('shutterCurtain');
    play(curtain,38,1,[{opacity:0},{opacity:.84,offset:.2},{opacity:0}],{duration:duration(38,0)+delay12(38)+duration(38,1)});

    const c = state.cam;
    const vid = $('vfVideo');
    const isLiveReady = c.source === 'live' && vid && vid.readyState >= 2 && vid.videoWidth > 0 && vid.videoHeight > 0;
    const zoom = c.focals[c.focalIdx] / 24;

    c.shotsCount++;
    const newId = `p_shot_${Date.now()}`;
    const newEdits = defaultEdits();
    const isoDelta = c.proOn && c.isoIdx > 0 ? (c.isoIdx - 1) * 0.16 : 0;
    const ssDelta = c.proOn && c.ssIdx > 0 ? (c.ssIdx - 5) * 0.14 : 0;
    newEdits.evOffset = c.ev + (c.flash ? 0.55 : 0) + isoDelta + ssDelta;
    newEdits.camFilm = c.film === '原相' ? '' : c.film;

    let capturedSrc = PHOTO_SRCS[c.sampleIdx];
    let capturedNameIndex = c.sampleIdx;

    if (isLiveReady) {
      const vw = vid.videoWidth;
      const vh = vid.videoHeight;
      const vfEl = $('viewfinder');
      const targetAspect = (vfEl.clientWidth && vfEl.clientHeight) ? (vfEl.clientWidth / vfEl.clientHeight) : (416 / 508);
      const outH = Math.min(1440, Math.max(720, vh));
      const outW = Math.round(outH * targetAspect);
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      const coverScale = Math.max(outW / vw, outH / vh) * zoom;
      const cropW = outW / coverScale;
      const cropH = outH / coverScale;
      const sx = (vw - cropW) / 2;
      const sy = (vh - cropH) / 2;
      ctx.save();
      ctx.imageSmoothingQuality = 'high';
      if (c.facing === 'user') {
        ctx.translate(outW, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(vid, sx, sy, cropW, cropH, 0, 0, outW, outH);
      ctx.restore();
      capturedSrc = canvas.toDataURL('image/jpeg', 0.92);
      capturedNameIndex = 0;
      newEdits.focalZoom = 1;
      newEdits.flipped = false;
    } else {
      newEdits.focalZoom = zoom;
      newEdits.flipped = c.flipped;
    }

    state.photos.unshift({
      id: newId,
      nameIndex: capturedNameIndex,
      customShotNo: c.shotsCount,
      src: capturedSrc,
      edits: newEdits
    });
    c.lastCapturedId = newId;
    state.recentPhotoId = newId;
    renderCamera();
    showToast(t().capturedToast);
  });

  $('btnCamThumb').addEventListener('click', () => {
    if (state.cam.lastCapturedId&&state.photos.some(p=>p.id===state.cam.lastCapturedId)) {
      reviewShot();
    } else {
      goScreen('screen-album');
    }
  });

  /* =========================================================================
   * 10. 06 EDITOR WORKBENCH + ALL 6 TOOLS + 60FPS WHEELS + EXPORT
   * ========================================================================= */
  const TOOL_META = {
    rotate: {
      i18nKey: 'rotateTool',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/></svg>'
    },
    auto: {
      i18nKey: 'toolAuto',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><path d="M5 19l1-2.5L8.5 15.5 6 14.5 5 12l-1 2.5-2.5 1 2.5 1L5 19z"/></svg>'
    },
    adjust: {
      i18nKey: 'toolAdjust',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/></svg>'
    },
    local: {
      i18nKey: 'toolLocal',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2.5"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>'
    },
    wb: {
      i18nKey: 'toolWb',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18"/><circle cx="12" cy="12" r="9"/></svg>'
    },
    crop: {
      i18nKey: 'toolCrop',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>'
    },
    heal: {
      i18nKey: 'toolHeal',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="8" width="16" height="8" rx="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>'
    }
  };

  function getActivePhoto() {
    return getPhotoById(state.activePhotoId);
  }

  function pushUndoSnapshot(snapshot) {
    state.editor.undoStack.push(cloneEdits(snapshot));
    if (state.editor.undoStack.length > 30) state.editor.undoStack.shift();
    state.editor.redoStack = [];
    syncUndoRedoBtns();
  }

  function syncUndoRedoBtns() {
    $('btnUndo').disabled = state.editor.undoStack.length === 0;
    $('btnRedo').disabled = state.editor.redoStack.length === 0;
  }

  function fitViewportAspect(vp, img, crop, maxW, maxH, isEditor = false) {
    const stage = isEditor ? $('editorStage') : null;
    if (stage) {
      stage.style.marginTop = '';
      stage.style.height = '';
    }
    if (crop === '1-1') {
      const s = Math.min(maxW, maxH);
      vp.style.width = `${s}px`;
      vp.style.height = `${s}px`;
      return;
    }
    if (crop === '4-3') {
      const w = Math.min(maxW, Math.round(maxH * (4 / 3)));
      vp.style.width = `${w}px`;
      vp.style.height = `${Math.round(w * (3 / 4))}px`;
      return;
    }
    if (img.naturalWidth > 0 && img.naturalHeight > 0 && img.naturalHeight > img.naturalWidth) {
      const ratio = img.naturalWidth / img.naturalHeight;
      if (isEditor && stage) {
        const panelOpen = !!($('screen-editor').dataset.panel || $('screen-editor').classList.contains('sub'));
        const availH = panelOpen ? 464 : 586;
        const fullWHeight = Math.round(440 / ratio);
        const h = Math.min(availH, fullWHeight);
        const w = Math.min(440, Math.round(h * ratio));
        stage.style.height = `${h}px`;
        stage.style.marginTop = `${panelOpen ? 122 : Math.max(122, Math.round((812 - 114 - h) / 2 + 114))}px`;
        vp.style.width = `${w}px`;
        vp.style.height = `${h}px`;
      } else {
        const w = Math.max(120, Math.min(maxW, Math.round(maxH * ratio)));
        vp.style.width = `${w}px`;
        vp.style.height = `${maxH}px`;
      }
    } else {
      vp.style.width = '';
      vp.style.height = '';
    }
  }

  function renderEditorPhoto() {
    const p = getActivePhoto();
    const e = p.edits;
    const img = $('edImg');
    const vp = $('photoViewport');
    const applyFit = () => fitViewportAspect(vp, img, state.editor.comparing ? 'orig' : e.crop, 440, 293, true);
    if (img.getAttribute('src') !== p.src) {
      img.onload = applyFit;
      img.src = p.src;
    }

    vp.classList.remove('crop-1-1', 'crop-4-3');
    if (!state.editor.comparing) {
      if (e.crop === '1-1') vp.classList.add('crop-1-1');
      else if (e.crop === '4-3') vp.classList.add('crop-4-3');
    }
    applyFit();

    if (state.editor.comparing) {
      img.style.filter = '';
      img.style.transform = '';
      applyLocalOverlay($('localOverlay'), e, false);
    } else {
      img.style.filter = buildEditsFilter(e);
      const baseScale = (e.rotate % 180 !== 0 ? 1.48 : 1) * (e.focalZoom || 1);
      const sx = e.flipped ? -baseScale : baseScale;
      img.style.transform = (e.rotate || baseScale > 1.001 || e.flipped)
        ? `rotate(${e.rotate}deg) scale(${sx.toFixed(3)}, ${baseScale.toFixed(3)})`
        : '';
      applyLocalOverlay($('localOverlay'), e, true);
    }

    // Local draggable handle
    const handle = $('localHandle');
    handle.classList.toggle('show', state.editor.subtool === 'local' && !state.editor.comparing);
    handle.style.left = `${e.localX}%`;
    handle.style.top = `${e.localY}%`;

    // Heal spots
    const healLayer = $('healLayer');
    healLayer.innerHTML = '';
    if (!state.editor.comparing) {
      e.heals.forEach((h) => {
        const dot = document.createElement('div');
        dot.className = 'heal-dot';
        dot.style.backgroundImage='url("'+p.src+'")';
        dot.style.backgroundSize=vp.offsetWidth+'px '+vp.offsetHeight+'px';
        dot.style.backgroundPosition=(18-vp.offsetWidth*h.x/100-22)+'px '+(18-vp.offsetHeight*h.y/100)+'px';
        dot.style.left = `${h.x}%`;
        dot.style.top = `${h.y}%`;
        healLayer.appendChild(dot);
      });
    }

    // Meta status chip
    const isPortrait = img.naturalHeight > img.naturalWidth;
    const ratioLabel = e.crop === 'orig' ? (isPortrait ? '3:4' : '3:2') : e.crop.replace('-', ':');
    const edited = isEdited(e);
    const chip = $('edStatusChip');
    chip.textContent = ratioLabel;
    chip.classList.toggle('edited', edited);
  }

  function renderStylesRow() {
    const p = getActivePhoto();
    const row = $('stylesRow');
    row.innerHTML = '';
    const dict = t();
    dict.styles.forEach((s) => {
      const btn = document.createElement('button');
      const active = p.edits.style === s.id;
      btn.className = 'style-tile' + (active ? ' active' : '');
      btn.innerHTML = `<div class="style-thumb"><img src="${p.src}" style="filter:${s.filter}" alt="" /></div><span>${s.name}</span>`;
      btn.addEventListener('click', () => {
        if (p.edits.style === s.id) return;
        p.edits.style = s.id;
        renderEditorAll();
      });
      row.appendChild(btn);
    });
    const curStyle = dict.styles.find((s) => s.id === p.edits.style) || dict.styles[0];
    $('styleActiveName').textContent = dict.styleActiveLabel(curStyle.name, curStyle.id === 'orig');
  }

  function renderToolsGrid() {
    const p = getActivePhoto();
    const e = p.edits;
    const dict = t();
    const grid = $('toolsGrid');
    grid.innerHTML = '';

    const enabledList = state.editor.toolOrder.filter((id) => state.editor.toolEnabled[id]);
    const list = state.editor.showAllTools ? state.editor.toolOrder : enabledList;
    grid.style.gridTemplateColumns = list.length <= 5 ? `repeat(${Math.max(1, list.length)}, 1fr)` : 'repeat(3, 1fr)';

    $('toolsHeading').textContent = state.editor.showAllTools ? dict.allTools : dict.favTools;
    $('btnToggleAllTools').textContent = state.editor.showAllTools ? dict.collapseTools : dict.allTools;

    list.forEach((id) => {
      const meta = TOOL_META[id];
      const btn = document.createElement('button');
      const active =
        (id === 'auto' && e.auto) ||
        (id === 'adjust' && (e.bright || e.contrast || e.hl || e.shadow || e.sat)) ||
        (id === 'local' && e.localOn && e.localVal !== 0) ||
        (id === 'wb' && e.wb !== 0) ||
        (id === 'crop' && (e.crop !== 'orig' || e.rotate !== 0)) ||
        (id === 'heal' && e.heals.length > 0);

      btn.dataset.tool=id;btn.className = 'tool-item' + (active ? ' active' : '');
      btn.innerHTML = `<div class="tool-icon">${meta.svg}</div><span>${dict[meta.i18nKey]}</span>`;
      btn.addEventListener('click', () => handleToolClick(id));
      grid.appendChild(btn);
    });
  }

  function handleToolClick(id) {
    const p = getActivePhoto();
        openSubtool(id);
  }

  function openSubtool(sub) {
    const p = getActivePhoto();
    state.editor.preSubSnapshot = cloneEdits(p.edits);
    state.editor.subtool = sub;state.editor.showAllTools=false;
    if(sub==='auto'){
      const v=p.edits.auto||78;$('autoRange').value=v;p.edits.auto=v;updateAuto();
    }
    if(sub==='rotate') updateRotate();
    if (sub === 'local' && !p.edits.localOn) {
      p.edits.localOn = true;
      
    }
    syncDockVisibility();
    if (sub === 'adjust') syncAdjustUI();
    if (sub === 'local') {
      localWheel.setValue(p.edits.localVal, false);
      $('localVal').textContent = (p.edits.localVal > 0 ? '+' : '') + Math.round(p.edits.localVal);
    }
    if (sub === 'wb') {
      wbWheel.setValue(p.edits.wb, false);
      $('wbVal').textContent = (p.edits.wb > 0 ? '+' : '') + Math.round(p.edits.wb);
    }
    if (sub === 'crop') syncCropUI();
    if (sub === 'heal') syncHealUI();
    renderEditorPhoto();
  }

  function closeSubtool(commit) {
    const p = getActivePhoto();
    if (commit) {
      if (state.editor.preSubSnapshot) {
        pushUndoSnapshot(state.editor.preSubSnapshot);
      }
    } else if (state.editor.preSubSnapshot) {
      p.edits = cloneEdits(state.editor.preSubSnapshot);
    }
    state.editor.preSubSnapshot = null; state.editor.tab='';
    state.editor.subtool = null;
    syncDockVisibility();
    renderEditorAll();
  }

  function syncDockVisibility() {
    const inSub = !!state.editor.subtool;const prevPanel=$('screen-editor').dataset.panel;
    $('dockTabs').style.display = inSub ? 'none' : 'grid';
    document.querySelectorAll('.dock-pane').forEach((pane) => {
      pane.classList.toggle('active', !inSub && pane.id === `pane-${state.editor.tab}`);
    });
    document.querySelectorAll('.subtool-pane').forEach((pane) => {
      pane.classList.toggle('active', inSub && pane.id === `sub-${state.editor.subtool}`);
    });
    document.querySelectorAll('.dock-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.editor.tab);
    });panelMotion(prevPanel);renderEditorPhoto();
  }

  function renderEditorAll() {
    const p = getActivePhoto();
    $('edTitle').textContent = getPhotoTitle(p);
    syncUndoRedoBtns();
    syncDockVisibility();
    renderEditorPhoto();
    renderStylesRow();
    renderToolsGrid();
    renderExportPills();
  }

  // Editor Top Bar Controls
  $('btnEdBack').addEventListener('click', () => {
    if(state.editor.tab==='styles' && !state.editor.subtool){finishStyle(false);return}
    if (state.editor.subtool) {
      closeSubtool(false);
    } else {
      goScreen('screen-album');
    }
  });

  $('btnUndo').addEventListener('click', () => {
    if (!state.editor.undoStack.length) return;
    const p = getActivePhoto();
    state.editor.redoStack.push(cloneEdits(p.edits));
    p.edits = state.editor.undoStack.pop();
    renderEditorAll();
  });

  $('btnRedo').addEventListener('click', () => {
    if (!state.editor.redoStack.length) return;
    const p = getActivePhoto();
    state.editor.undoStack.push(cloneEdits(p.edits));
    p.edits = state.editor.redoStack.pop();
    renderEditorAll();
  });

  $('btnEdMore').addEventListener('click', () => openOverlay($('popEdMore')));
  $('moreCustom').addEventListener('click', () => { closeOverlays(); openCustomToolsSheet(); });
  $('moreLang').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'ko' : 'zh';
    closeOverlays();
    applyI18n();
  });
  $('moreReplace').addEventListener('click', () => { closeOverlays(); openPhotoPicker('replace'); });
  $('moreDelete').addEventListener('click', () => {
    if (state.photos.length <= 1) {
      closeOverlays();
      showToast(t().lastPhotoToast);
      return;
    }
    openOverlay($('modalDeletePhoto'));
  });

  $('btnConfirmDelPhoto').addEventListener('click', () => {
    closeOverlays();
    if (state.photos.length <= 1) return;
    state.photos = state.photos.filter((p) => p.id !== state.activePhotoId);
    state.activePhotoId = state.photos[0].id;
    state.recentPhotoId = state.photos[0].id;
    showToast(t().deletedToast);
    goScreen('screen-album');
  });

  // Dock 3-Tab Switcher
  document.querySelectorAll('.dock-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if(btn.dataset.tab==='styles')styleStart=cloneEdits(getActivePhoto().edits);
      state.editor.tab = state.editor.tab===btn.dataset.tab?'':btn.dataset.tab; state.editor.showAllTools=false;renderToolsGrid();
      syncDockVisibility();
    });
  });

  $('dockHandle').addEventListener('click', () => {
    if (state.editor.subtool) closeSubtool(false);else if(!dragged){state.editor.showAllTools=!state.editor.showAllTools;renderToolsGrid();panelMotion(null)}
  });

  $('btnToggleAllTools').addEventListener('click', () => {
    state.editor.showAllTools = !state.editor.showAllTools;
    renderToolsGrid();
  });

  $('btnCustomTools').addEventListener('click', () => openCustomToolsSheet());

  // Customize Favorite Tools Sheet
  function openCustomToolsSheet() {
    draft=state.editor.toolOrder.slice(); enabled={...state.editor.toolEnabled};renderCustomToolsList();
    openOverlay($('sheetCustomTools'));
  }

  $('btnSaveCustomTools').addEventListener('click', () => { state.editor.toolOrder=draft;state.editor.toolEnabled=enabled;
    closeOverlays();
    renderToolsGrid();syncDockVisibility();
    showToast(t().savedToolsToast);
  });

  // Press & Hold Compare Original (Button + Photo Stage + Swipe Left/Right to switch photo!)
  function setComparing(on) {
    if (state.editor.comparing === on) return;
    state.editor.comparing = on;play($('edImg'),145,5,[{opacity:.7},{opacity:1}]);
    $('origBadge').classList.toggle('show', on);
    renderEditorPhoto();
  }

  const cmpBtn = $('btnCompareOrig');
  cmpBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); setComparing(true); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => cmpBtn.addEventListener(ev, () => setComparing(false)));

  let stageStartX = 0;
  let stageDown = false;
  let holdTimer = 0;
  $('editorStage').addEventListener('pointerdown', (e) => {
    if (e.target.closest('#localHandle')) return;
    if (state.editor.subtool === 'heal') {
      const rect = $('photoViewport').getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
        getActivePhoto().edits.heals.push({ x: +x.toFixed(1), y: +y.toFixed(1) });
        syncHealUI();
        renderEditorPhoto();
      }
      return;
    }
    if (state.editor.subtool === 'local') return;
    stageDown = true;
    stageStartX = e.clientX;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      if (stageDown) setComparing(true);
    }, 150);
  });

  $('editorStage').addEventListener('pointermove', (e) => {
    if (!stageDown) return;
    if (Math.abs(e.clientX - stageStartX) > 16) {
      clearTimeout(holdTimer);
      setComparing(false);
    }
  });

  const endStagePointer = (e) => {
    if (!stageDown) return;
    stageDown = false;
    clearTimeout(holdTimer);
    const wasComparing = state.editor.comparing;
    setComparing(false);
    if (!wasComparing && state.editor.tab!=='styles' && !state.editor.subtool && e && typeof e.clientX === 'number') {
      const dx = e.clientX - stageStartX;
      if (Math.abs(dx) > 56 && state.photos.length > 1) {
        const curIdx = state.photos.findIndex((p) => p.id === state.activePhotoId);
        const nextIdx = dx < 0
          ? (curIdx + 1) % state.photos.length
          : (curIdx - 1 + state.photos.length) % state.photos.length;
        state.activePhotoId = state.photos[nextIdx].id;
        state.recentPhotoId = state.activePhotoId;
        state.editor.undoStack = [];
        state.editor.redoStack = [];
        renderEditorAll();play($('photoViewport'),145,dx<0?3:4,[{transform:'translateX('+(dx<0?100:-100)+'%)'},{transform:'none'}]);
      }
    }
  };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => $('editorStage').addEventListener(ev, endStagePointer));

  // Sub-tool Cancel / Apply wiring
  $('btnSubCancel').addEventListener('click', () => closeSubtool(false));
  $('btnSubApply').addEventListener('click', () => closeSubtool(true));
  document.querySelectorAll('[data-sub-cancel]').forEach((btn) => btn.addEventListener('click', () => closeSubtool(false)));
  document.querySelectorAll('[data-sub-apply]').forEach((btn) => btn.addEventListener('click', () => closeSubtool(true)));

  // SUB-TOOL 1: BASIC ADJUST (5 switchable params + 60fps wheel!)
  const adjWheel = new RollingWheel({
    box: $('adjWheel'),
    track: $('adjTrack'),
    readout: $('adjReadout'),
    min: -100,
    max: 100,
    step: 5,
    majorStep: 25,
    subDivisions: 1,
    pxPerUnit: 2.2,
    defaultVal: 0,
    getNaturalDir: () => state.cam.naturalWheel,
    format: (v) => {
      const n = Math.round(v);
      return n > 0 ? `+${n}` : String(n);
    },
    labelFormat: (v) => (v === 0 ? '' : (v > 0 ? `+${v}` : String(v))),
    onChange: (v) => {
      const n = Math.round(v);
      const p = getActivePhoto();
      p.edits[state.editor.adjParam] = n;
      $('adjCurVal').textContent = n > 0 ? `+${n}` : String(n);
      renderEditorPhoto();
    }
  });

  function syncAdjustUI() {
    const dict = t();
    const p = getActivePhoto();
    const tabsEl = $('adjParamTabs');
    tabsEl.innerHTML = '';
    dict.adjParams.forEach((param) => {
      const btn = document.createElement('button');
      btn.className = 'param-tab' + (state.editor.adjParam === param.id ? ' active' : '');
      btn.textContent = param.name;
      btn.addEventListener('click', () => {
        state.editor.adjParam = param.id;
        syncAdjustUI();
      });
      tabsEl.appendChild(btn);
    });
    const cur = dict.adjParams.find((x) => x.id === state.editor.adjParam) || dict.adjParams[0];
    const val = p.edits[cur.id] || 0;
    $('adjCurName').textContent = cur.name;
    $('adjCurDesc').textContent = cur.desc;
    $('adjCurVal').textContent = val > 0 ? `+${val}` : String(val);
    adjWheel.setValue(val, false);
  }

  $('btnAdjReset').addEventListener('click', () => {
    const p = getActivePhoto();
    p.edits[state.editor.adjParam] = 0;
    $('adjCurVal').textContent = '0';
    adjWheel.animateTo(0, true);
  });

  // SUB-TOOL 2: LOCAL ADJUST (draggable spotlight + 60fps wheel!)
  const localWheel = new RollingWheel({
    box: $('localWheel'),
    track: $('localTrack'),
    readout: $('localReadout'),
    min: -50,
    max: 60,
    step: 5,
    majorStep: 20,
    pxPerUnit: 3.1,
    defaultVal: 0,
    getNaturalDir: () => state.cam.naturalWheel,
    format: (v) => {
      const n = Math.round(v);
      return n > 0 ? `+${n}` : String(n);
    },
    labelFormat: (v) => (v === 0 ? '' : (v > 0 ? `+${v}` : String(v))),
    onChange: (v) => {
      const n = Math.round(v);
      const p = getActivePhoto();
      p.edits.localOn = true;
      p.edits.localVal = n;
      $('localVal').textContent = n > 0 ? `+${n}` : String(n);
      renderEditorPhoto();
    }
  });

  let dragLocal = false;
  $('localHandle').addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    e.preventDefault();
    dragLocal = true;
    try { $('localHandle').setPointerCapture(e.pointerId); } catch (_) {}
  });
  $('localHandle').addEventListener('pointermove', (e) => {
    if (!dragLocal) return;
    const rect = $('photoViewport').getBoundingClientRect();
    const x = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    const p = getActivePhoto();
    p.edits.localX = +x.toFixed(1);
    p.edits.localY = +y.toFixed(1);
    renderEditorPhoto();
  });
  ['pointerup', 'pointercancel'].forEach((ev) => {
    $('localHandle').addEventListener(ev, () => { dragLocal = false; });
  });

  // SUB-TOOL 3: WHITE BALANCE (60fps wheel!)
  const wbWheel = new RollingWheel({
    box: $('wbWheel'),
    track: $('wbTrack'),
    readout: $('wbReadout'),
    min: -100,
    max: 100,
    step: 5,
    majorStep: 25,
    pxPerUnit: 2.2,
    defaultVal: 0,
    getNaturalDir: () => state.cam.naturalWheel,
    format: (v) => {
      const n = Math.round(v);
      return n > 0 ? `+${n}` : String(n);
    },
    labelFormat: (v) => (v === 0 ? '' : (v > 0 ? `+${v}` : String(v))),
    onChange: (v) => {
      const n = Math.round(v);
      getActivePhoto().edits.wb = n;
      $('wbVal').textContent = n > 0 ? `+${n}` : String(n);
      renderEditorPhoto();
    }
  });

  // SUB-TOOL 4: CROP & ROTATE
  function syncCropUI() {
    const e = getActivePhoto().edits;
    const rLabel = e.crop === 'orig' ? '3:2' : e.crop.replace('-', ':');
    $('cropHint').textContent = `${t().sizeOrig} ${rLabel} · ${e.rotate}°`;
    document.querySelectorAll('#sub-crop [data-ratio]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ratio === e.crop);
    });
  }

  document.querySelectorAll('#sub-crop [data-ratio]').forEach((btn) => {
    btn.addEventListener('click', () => {
      getActivePhoto().edits.crop = btn.dataset.ratio;
      syncCropUI();
      renderEditorPhoto();
    });
  });

  $('btnRotate90').addEventListener('click', () => {
    const e = getActivePhoto().edits;
    e.rotate = (e.rotate + 90) % 360;
    syncCropUI();
    renderEditorPhoto();
  });

  $('btnCropReset').addEventListener('click', () => {
    const e = getActivePhoto().edits;
    e.crop = 'orig';
    e.rotate = 0;
    syncCropUI();
    renderEditorPhoto();
  });

  // SUB-TOOL 5: HEAL
  function syncHealUI() {
    const count = getActivePhoto().edits.heals.length;
    $('healCount').textContent = `${count} ${t().healUnit}`;
  }

  /* =========================================================================
   * 11. EXPORT SETTINGS DROPDOWNS + CUSTOM PIXEL VALIDATION + EXPORT COMPLETE
   * ========================================================================= */
  function getExportSizeLabel() {
    const d = t();
    if (state.exp.size === 'orig') return d.sizeOrig;
    if (state.exp.size === '2048') return d.size2048;
    if (state.exp.size === '1080') return d.size1080;
    return `${state.exp.customPx} px`;
  }

  function getExportQualLabel() {
    const d = t();
    if (state.exp.qual === '100') return d.qual100;
    if (state.exp.qual === '95') return d.qual95;
    if (state.exp.qual === '85') return d.qual85;
    return d.qual70;
  }

  function renderExportPills() {
    $('valExpSize').textContent = getExportSizeLabel();
    $('valExpFmt').textContent = state.exp.fmt;
    $('valExpQual').textContent = getExportQualLabel();
    // Hide JPG quality pill for lossless PNG / HEIC, keeping value preserved when switching back!
    $('btnExpQual').classList.toggle('hidden', state.exp.fmt !== 'JPG');
  }

  function buildPopoverItems(popEl, items, currentVal, onSelect) {
    popEl.innerHTML = '';
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'pop-item';
      btn.innerHTML = `<span>${item.label}</span><span>${item.val === currentVal ? '✓' : ''}</span>`;
      btn.addEventListener('click', () => {
        closeOverlays();
        onSelect(item.val);
      });
      popEl.appendChild(btn);
    });
    openOverlay(popEl);
  }

  $('btnExpSize').addEventListener('click', () => {
    const d = t();
    buildPopoverItems(
      $('popExpSize'),
      [
        { val: 'orig', label: d.sizeOrig },
        { val: '2048', label: d.size2048 },
        { val: '1080', label: d.size1080 },
        { val: 'custom', label: d.sizeCustom }
      ],
      state.exp.size,
      (val) => {
        if (val === 'custom') {
          $('inputCustomSize').value = state.exp.size==='custom'?String(state.exp.customPx):'';
          $('customSizeErr').style.display = 'none';
          $('customSizeBox').classList.remove('error');
          openOverlay($('modalCustomSize'));
          setTimeout(() => $('inputCustomSize').focus(), 80);
        } else {
          state.exp.size = val;
          renderExportPills();
        }
      }
    );
  });

  $('btnSaveCustomSize').addEventListener('click', () => {
    const raw = /^\d{1,4}$/.test($('inputCustomSize').value)?Number($('inputCustomSize').value):NaN;
    if (isNaN(raw) || raw < 64 || raw > 4096) {
      $('customSizeErr').style.display = 'block';
      $('customSizeBox').classList.add('error');
      return;
    }
    state.exp.customPx = raw;
    state.exp.size = 'custom';
    closeOverlays();
    renderExportPills();
  });

  $('btnExpFmt').addEventListener('click', () => {
    buildPopoverItems(
      $('popExpFmt'),
      [
        { val: 'JPG', label: 'JPG' },
        { val: 'PNG', label: 'PNG' },
        { val: 'HEIC', label: 'HEIC' }
      ],
      state.exp.fmt,
      (val) => {
        state.exp.fmt = val;
        renderExportPills();
      }
    );
  });

  $('btnExpQual').addEventListener('click', () => {
    const d = t();
    buildPopoverItems(
      $('popExpQual'),
      [
        { val: '100', label: d.qual100 },
        { val: '95', label: d.qual95 },
        { val: '85', label: d.qual85 },
        { val: '70', label: d.qual70 }
      ],
      state.exp.qual,
      (val) => {
        state.exp.qual = val;
        renderExportPills();
      }
    );
  });

  let lastExportedFile = null;
  let lastExportedUrl = '';

  async function renderEditedPhotoBlob(p) {
    const e = p.edits;
    const srcImg = new Image();
    srcImg.crossOrigin = 'anonymous';
    srcImg.src = p.src;
    await new Promise((resolve, reject) => {
      if (srcImg.complete && srcImg.naturalWidth) return resolve();
      srcImg.onload = resolve;
      srcImg.onerror = reject;
    });

    const nw = srcImg.naturalWidth || 1200;
    const nh = srcImg.naturalHeight || 800;
    const rot = ((e.rotate % 360) + 360) % 360;
    const swapped = rot === 90 || rot === 270;
    const baseW = swapped ? nh : nw;
    const baseH = swapped ? nw : nh;

    let targetAspect = baseW / baseH;
    if (e.crop === '1-1') targetAspect = 1;
    else if (e.crop === '4-3') targetAspect = 4 / 3;

    let longEdge = Math.max(baseW, baseH);
    if (state.exp.size === '2048') longEdge = 2048;
    else if (state.exp.size === '1080') longEdge = 1080;
    else if (state.exp.size === 'custom') longEdge = Math.max(64, Math.min(4096, Number(state.exp.customPx) || 2048));
    longEdge = Math.min(4096, longEdge);

    const outW = targetAspect >= 1 ? Math.round(longEdge) : Math.round(longEdge * targetAspect);
    const outH = targetAspect >= 1 ? Math.round(longEdge / targetAspect) : Math.round(longEdge);

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, outW, outH);

    ctx.save();
    ctx.filter = buildEditsFilter(e) || 'none';
    ctx.translate(outW / 2, outH / 2);
    if (rot) ctx.rotate((rot * Math.PI) / 180);
    const zoom = e.focalZoom || 1;
    const coverScale = Math.max(outW / baseW, outH / baseH) * zoom;
    const drawW = nw * coverScale;
    const drawH = nh * coverScale;
    if (e.flipped) ctx.scale(-1, 1);
    ctx.drawImage(srcImg, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    // Bake local lighting adjustment if active
    if (e.localOn && e.localVal !== 0) {
      const cx = (e.localX / 100) * outW;
      const cy = (e.localY / 100) * outH;
      const radius = Math.max(outW, outH) * 0.45;
      const alpha = Math.min(0.68, Math.abs(e.localVal) / 85);
      const isLight = e.localVal > 0;
      ctx.save();
      ctx.globalCompositeOperation = isLight ? 'screen' : 'multiply';
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      if (isLight) {
        grad.addColorStop(0, `rgba(255,244,214,${alpha.toFixed(2)})`);
        grad.addColorStop(0.5, `rgba(255,244,214,${(alpha * 0.35).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(255,244,214,0)');
      } else {
        grad.addColorStop(0, `rgba(0,0,0,${alpha.toFixed(2)})`);
        grad.addColorStop(0.5, `rgba(0,0,0,${(alpha * 0.35).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, outW, outH);
      ctx.restore();
    }

    const isPng = state.exp.fmt === 'PNG';
    const mime = isPng ? 'image/png' : 'image/jpeg';
    const ext = isPng ? 'png' : 'jpg';
    const qual = isPng ? undefined : Math.max(0.5, Math.min(1, Number(state.exp.qual) / 100 || 0.95));

    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), mime, qual);
    });
    const safeTitle = (getPhotoTitle(p) || 'darkroom').replace(/[\\/:*?"<>|]/g, '_');
    const filename = `${safeTitle}.${ext}`;
    const file = new File([blob], filename, { type: mime });
    if (lastExportedUrl) URL.revokeObjectURL(lastExportedUrl);
    lastExportedUrl = URL.createObjectURL(blob);
    lastExportedFile = file;
    return { file, url: lastExportedUrl };
  }

  function triggerBlobDownload(url, filename) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'darkroom.jpg';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // In-button Export Progress (0% -> 100% -> ✓ 已保存 -> Screen 08)
  $('btnDoExport').addEventListener('click', () => {
    if (state.exp.running) return;
    state.exp.running = true;
    const btn = $('btnDoExport');
    const fill = $('expProgFill');
    const lbl = $('expProgLabel');
    const d = t();

    btn.classList.add('running');
    btn.classList.remove('done');
    renderEditedPhotoBlob(getActivePhoto()).catch(() => {});
    runProgress(btn,fill,lbl,d);
  });

  function renderExported() {
    const p = getActivePhoto();
    const e = p.edits;
    const vp = $('expViewport');
    const img = $('expPreviewImg');
    if (lastExportedUrl) {
      img.src = lastExportedUrl;
      img.style.filter = '';
      img.style.transform = '';
    } else {
      img.src = p.src;
      img.style.filter = buildEditsFilter(e);
      const baseScale = (e.rotate % 180 !== 0 ? 1.48 : 1) * (e.focalZoom || 1);
      const sx = e.flipped ? -baseScale : baseScale;
      img.style.transform = (e.rotate || baseScale > 1.001 || e.flipped)
        ? `rotate(${e.rotate}deg) scale(${sx.toFixed(3)}, ${baseScale.toFixed(3)})`
        : '';
    }

    const applyExpFit = () => fitViewportAspect(vp, img, e.crop, 364, 244);
    img.onload = applyExpFit;
    applyExpFit();

    vp.querySelectorAll('.local-overlay,.heal-dot').forEach(n=>n.remove());
    if (!lastExportedUrl) {
      const glow=document.createElement('div');glow.className='local-overlay';vp.append(glow);applyLocalOverlay(glow,e,true);
      $('healLayer').querySelectorAll('.heal-dot').forEach(n=>vp.append(n.cloneNode(true)));
    }
    $('expResultFilename').textContent = lastExportedFile ? lastExportedFile.name : `${getPhotoTitle(p)}`;
    $('expResSize').textContent = getExportSizeLabel();
    $('expResFmt').textContent = state.exp.fmt;
    $('expResQual').textContent = getExportQualLabel();
    $('expResQualRow').classList.toggle('hidden', state.exp.fmt !== 'JPG');
  }

  $('btnSaveToPhone').addEventListener('click', async () => {
    try {
      if (!lastExportedFile || !lastExportedUrl) {
        await renderEditedPhotoBlob(getActivePhoto());
      }
      if (lastExportedFile && navigator.canShare && navigator.canShare({ files: [lastExportedFile] })) {
        await navigator.share({
          files: [lastExportedFile],
          title: lastExportedFile.name
        });
        showToast(t().saveSuccessToast);
        return;
      }
      triggerBlobDownload(lastExportedUrl, lastExportedFile ? lastExportedFile.name : 'darkroom.jpg');
      showToast(t().downloadStartToast);
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (lastExportedUrl) {
        triggerBlobDownload(lastExportedUrl, lastExportedFile ? lastExportedFile.name : 'darkroom.jpg');
        showToast(t().downloadStartToast);
      }
    }
  });

  $('btnExpContinue').onclick=()=>{state.editor.tab='';goScreen('screen-editor')};
  $('btnExpHome').addEventListener('click', () => goScreen('screen-album'));

  /* =========================================================================
   * 12. SHARED OVERLAY CLOSE LISTENERS & INITIAL BOOT
   * ========================================================================= */
  $('backdrop').addEventListener('click', closeOverlays);
  document.querySelectorAll('[data-close]').forEach((btn) => btn.addEventListener('click', closeOverlays));

  // Motion is read from Page 12 rather than tied to refresh rate.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let scale12=1, cameraAllowed=false, dragged=false, draft=[], enabled={};
  const q=selector=>document.querySelector(selector);
  function resize12(){
    scale12=Math.min(innerWidth/440,innerHeight/956);
    $('app').style.setProperty('--scale',scale12);
  }
  resize12();window.addEventListener('resize',resize12);
  function duration(i,k=0){return timeline[i].tracks[k][0]}
  function delay12(i){return timeline[i].actions.find(a=>a[0]==='AFTER_TIMEOUT')?.[1]||0}
  function play(el,i,k,frames,options={}){
    if(!el||reduced.matches)return;
    const [duration,easing]=timeline[i].tracks[k];
    return el.animate(frames,{duration,easing,fill:'backwards',...options});
  }
  function glimmer(id){
    const bg=q('#'+id+' .aura-bg');
    if(!bg)return;
    for(const a of bg.getAnimations())a.cancel();
    const times=timeline[51].actions.map(a=>a[1]+duration(51,a[4]));
    const total=times.reduce((a,b)=>a+b);
    play(bg,51,0,[{filter:'brightness(1)'},{filter:'brightness(1.11)',offset:times[0]/total},{filter:'brightness(.94)',offset:1-times[2]/total},{filter:'brightness(1)'}],{duration:total,iterations:Infinity});
  }
  function screenMotion(old,id){
    const el=$(id);
    if(old)q('#'+old+' .aura-bg')?.getAnimations().forEach(a=>a.cancel());
    glimmer(id);
    const pair=old+'>'+id;
    const [i,k]=({
      'screen-launch>screen-welcome':[140,0],'screen-welcome>screen-auth':[141,2],
      'screen-auth>screen-welcome':[142,7],'screen-auth>screen-album':[142,6],
      'screen-album>screen-camera':[143,5],'screen-album>screen-editor':[143,2],
      'screen-editor>screen-album':[145,1],'screen-camera>screen-album':[34,2],
      'screen-editor>screen-exported':[94,0],'screen-exported>screen-editor':[147,0],
      'screen-exported>screen-album':[147,1]
    })[pair]||[143,0];
    if(id==='screen-welcome' && old==='screen-launch'){
      play(q('.welcome-card'),52,0,[{opacity:0,transform:'translateY(94px)'},{opacity:1,transform:'none'}],{delay:delay12(52)});
      play($('btnWelcomeLang'),54,0,[{opacity:0},{opacity:1}],{delay:delay12(54)});
      play(q('#screen-welcome .aura-bg'),50,1,[{transform:'translateY(-18px) scale(.47)'},{transform:'none'}]);
    }else if(id==='screen-auth'){
      play(q('#screen-auth .aura-bg'),50,2,[{transform:'translateY(78px)'},{transform:state.authMode==='register'?'rotate(-12deg)':'none'}]);
      play(q('.auth-card'),i,k,[{transform:'translateY(120px)',opacity:.3},{transform:'none',opacity:1}]);
    }else if(id==='screen-camera'||id==='screen-editor'&&old==='screen-album'){
      play(el,i,k,[{opacity:.55,transform:'translateY(26px) scale(.96)'},{opacity:1,transform:'none'}]);
    }else play(el,i,k,[{opacity:.25},{opacity:1}]);
  }
  // The first visible frame starts the clock, even when the tab opened in the background.
  async function prepareLaunch(){
    const light=new Image();
    light.src='./light.jpg';
    await light.decode().catch(()=>{});
    if(document.hidden)await new Promise(resolve=>{
      function visible(){if(!document.hidden){document.removeEventListener('visibilitychange',visible);resolve()}}
      document.addEventListener('visibilitychange',visible);
    });
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(state.screen!=='screen-launch')return;
      glimmer('screen-launch');
      play(q('#screen-launch .aura-bg'),140,1,[{opacity:0,transform:'translateY(-18px) scale(.3)'},{opacity:1,transform:'translateY(-18px) scale(.47)'}]);
      launchTimer=setTimeout(()=>{
        if(state.screen==='screen-launch')goScreen('screen-welcome');
      },delay12(reduced.matches?55:140));
    }));
  }
  window.addEventListener('load',prepareLaunch,{once:true});
  $('screen-camera').append($('proBar'));
  $('app').style.setProperty('--keyboard-time',duration(142,3)+'ms');
  function overlayMotion(el){
    const [i,k]=({sheetCamSettings:[31,0],sheetFilm:[32,0],sheetPicker:state.pickerMode==='camera'?[33,0]:[143,0],
      popLang:[61,1],popEdMore:[145,2],popExpSize:[18,0],popExpFmt:[20,0],popExpQual:[22,0],
      sheetAccount:[132,0],modalGuide:[82,0],modalCustomSize:[84,0]})[el.id]||[143,0];
    const [ms,easing]=timeline[i].tracks[k];
    el.style.setProperty('--duration',ms+'ms');el.style.setProperty('--curve',easing);
    if(el.classList.contains('popover'))play(el,i,k,[{transform:'scale(.78)',opacity:0},{transform:'scale(1)',opacity:1}]);
    if(el.classList.contains('sheet')&&state.screen!=='screen-camera')play(el,i,k,[{opacity:0,transform:'none'},{opacity:1,transform:'none'}]);
  }
  function panelMotion(prev){
    const sub=state.editor.subtool,tab=sub||state.editor.tab,screen=$('screen-editor');
    screen.dataset.panel=tab;screen.classList.toggle('sub',!!sub);
    $('edTitle').textContent=sub?(sub==='adjust'?(state.lang==='zh'?'基础调整':'기본 조정'):t()[TOOL_META[sub].i18nKey]):getPhotoTitle(getActivePhoto());
    if(tab==='styles')$('edTitle').textContent=t().tabStyles; if(sub==='auto')$('edTitle').textContent=state.lang==='zh'?'自动调整':'자동 조정';
    screen.style.setProperty('--dock-height',$('editorDock').offsetHeight+'px');
    if(prev!==tab){
      const pane=$(sub?'sub-'+sub:'pane-'+tab);
      if(pane)play(pane,sub?146:145,sub?0:tab==='tools'?7:8,[{opacity:0,transform:'translateY(44px)'},{opacity:1,transform:'none'}]);
      if(prev&&$( 'pane-'+prev)&&!tab){
        const ghost=$('pane-'+prev).cloneNode(true);
        ghost.removeAttribute('id');ghost.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
        ghost.inert=true;ghost.style.cssText='display:block;position:absolute;left:0;right:0;bottom:98px;pointer-events:none';
        screen.append(ghost);
        const a=play(ghost,60,9,[{opacity:1},{opacity:0,transform:'translateY(60px)'}]);if(a)a.onfinish=()=>ghost.remove();else ghost.remove();
      }
    }
  }
  $('edDelete').onclick=()=>$('moreDelete').click();
  $('savedBack').onclick=()=>$('btnExpContinue').click();
  $('resetTool').onclick=()=>{
    const e=getActivePhoto().edits,sub=state.editor.subtool;
    if(sub==='auto'){$('autoRange').value=0;updateAuto();return}
    if(sub==='rotate'){e.rotate=0;updateRotate();return}
    if(sub==='crop')return $('btnCropReset').click();
    if(sub==='heal'){e.heals=[];syncHealUI();renderEditorPhoto();return}
    ({adjust:adjWheel,local:localWheel,wb:wbWheel})[sub]?.animateTo(0);
  };
  for(const [name,w] of [['adj',adjWheel],['local',localWheel],['wb',wbWheel]]){
    const field=document.createElement('input');field.type='range';field.min=w.min;field.max=w.max;field.value=0;
    field.className='slider12';field.setAttribute('aria-label',name);
    $(name+'Wheel').after(field);
    field.insertAdjacentHTML('afterend','<div class="range-legend"><span>'+w.min+'</span><span>0 · 归零</span><span>+'+w.max+'</span></div>');
    field.oninput=()=>w.setValue(+field.value,true);
    const draw=w.render.bind(w);w.render=()=>{draw();field.value=w.value};
  }
  function dragHandle(handle,el){
    let y=0,dy=0;
    handle.onpointerdown=e=>{y=e.clientY;dy=0;dragged=false;handle.setPointerCapture(e.pointerId);el.style.transition='none'};
    handle.onpointermove=e=>{
      if(!handle.hasPointerCapture(e.pointerId))return;
      dy=(e.clientY-y)/scale12;dragged=Math.abs(dy)>6;
      el.style.transform='translateY('+Math.max(-35,dy)+'px)';
    };
    handle.onlostpointercapture=()=>{
      el.style.transition='';el.style.transform='';
      if(el===$('editorDock')&&dragged){
        if(dy>38&&!state.editor.showAllTools)state.editor.tab='';
        else state.editor.showAllTools=dy<0;
        renderToolsGrid();syncDockVisibility();play(el,60,8,[{transform:'translateY('+Math.max(-35,dy)+'px)'},{transform:'none'}]);
      }else if(dy>36)closeOverlays();
      setTimeout(()=>dragged=false,60);
    };
  }
  dragHandle($('dockHandle'),$('editorDock'));
  document.querySelectorAll('.sheet-grabber').forEach(h=>dragHandle(h,h.closest('.sheet')));
  function renderCustomToolsList(){
    const list=$('customToolsList');list.replaceChildren();
    const zh=state.lang==='zh';
    function move(id,target){
      const before=new Map([...list.querySelectorAll('[data-order]')].map(r=>[r.dataset.order,r.getBoundingClientRect().top]));
      const a=draft.indexOf(id),b=draft.indexOf(target);draft.splice(a,1);draft.splice(b,0,id);renderCustomToolsList();
      list.querySelectorAll('[data-order]').forEach(row=>play(row,60,8,[{transform:'translateY('+((before.get(row.dataset.order)-row.getBoundingClientRect().top)/scale12)+'px)'},{transform:'none'}]));
    }
    for(const active of [true,false]){
      const heading=document.createElement('h4');heading.textContent=active?(zh?'已添加':'추가됨'):(zh?'可添加':'추가 가능');list.append(heading);
      for(const id of draft.filter(id=>enabled[id]===active)){
        const row=document.createElement('div');row.className='setting-row';row.dataset.order=id;
        row.innerHTML='<button class="mini-btn">'+(active?'−':'+')+'</button>'+TOOL_META[id].svg+'<span>'+t()[TOOL_META[id].i18nKey]+'</span>'+(active?'<button class="moveTool" aria-label="拖动排序"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/></svg></button>':'');
        list.append(row);
        row.firstChild.onclick=()=>{if(active&&draft.filter(x=>enabled[x]).length===1)return;enabled[id]=!active;renderCustomToolsList()};
        if(active){
          const handle=row.lastChild;
          handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);row.style.opacity='.6'};
          handle.onpointerup=e=>{
            handle.releasePointerCapture(e.pointerId);row.style.opacity='';
            const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-order]')?.dataset.order;
            if(target&&enabled[target]&&target!==id)move(id,target);
            else if(target===id){const ids=draft.filter(x=>enabled[x]);move(id,ids[(ids.indexOf(id)+1)%ids.length])}
          };
        }
      }
    }
  }
  async function runProgress(btn,fill,lbl,d){
    const start=performance.now(),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const stops=[0,14,27,43,62,79,93,100];
    $('screen-editor').inert=true;
    try{
      lbl.textContent=d.exporting;lbl.dataset.percent='0%';
      play(btn,92,0,[{transform:'scale(.97)'},{transform:'none'}]);
      for(let n=1;n<stops.length;n++){
        const track=[0,1,2,3,4,0,5][n-1],from=stops[n-1],to=stops[n];
        const ms=duration(95,track),t0=performance.now();
        if(!reduced.matches)await new Promise(resolve=>{
          function step(t){
            const p=Math.max(0,Math.min(1,(t-t0)/ms)),value=from+(to-from)*p;
            fill.style.width=value+'%';lbl.dataset.percent=Math.round(value)+'%';
            if(p<1)requestAnimationFrame(step);else resolve();
          }
          requestAnimationFrame(step);
        });
        else await wait(ms);
      }
      await wait(120);
      btn.classList.remove('running');btn.classList.add('done');lbl.dataset.percent='';lbl.textContent=d.exportedDone;
      play(btn,95,6,[{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1)'}]);
      await wait(Math.max(0,delay12(94)-(performance.now()-start)));
      goScreen('screen-exported');
    }finally{
      $('screen-editor').inert=false;state.exp.running=false;
      btn.classList.remove('running','done');fill.style.width='0%';lbl.textContent=t().exportPhoto;
    }
  }

  // Simulated account form. No credentials are sent or persisted.
  let keyTarget=null, digits=false;
  const keyboard=$('keyboard'),card=q('.auth-card');
  function hideKeys(){
    if(!keyTarget)return;
    keyTarget.blur();keyTarget=null;keyboard.classList.remove('open');
    card.style.transform='';$('demoWrap').classList.remove('typing');
  }
  function showKeys(input){
    keyTarget=input;keyboard.classList.add('open');$('demoWrap').classList.add('typing');
    card.style.transform='translateY(-'+Math.max(0,keyboard.offsetHeight-62)+'px)';
  }
  function drawKeys(){
    keyboard.replaceChildren();
    const rows=digits?['1234567890','-/:;()$&@','.,?!\'']:['qwertyuiop','asdfghjkl','zxcvbnm'];
    for(const letters of [...rows,null]){
      const row=document.createElement('div'); keyboard.append(row);
      const keys=letters?[...letters]:[digits?'ABC':'123','@','空格','.','完成'];
      if(letters===rows[2])keys.push('⌫');
      for(const key of keys){
        const b=document.createElement('button');b.textContent=key;
        if(key.length>1)b.className=key==='空格'?'space':'wide';
        b.onpointerdown=e=>e.preventDefault();
        b.onclick=()=>{
          if(!keyTarget)return;
          if(key==='完成'){hideKeys();return}
          if(['123','ABC'].includes(key)){digits=!digits;drawKeys();return}
          keyTarget.value=key==='⌫'?keyTarget.value.slice(0,-1):keyTarget.value+(key==='空格'?' ':key);
          keyTarget.dispatchEvent(new Event('input'));
        };row.append(b);
      }
    }
  }
  drawKeys();
  for(const field of [$('inputEmail'),$('inputPass')]){
    field.inputMode='none';field.autocomplete='off';
    field.onfocus=()=>showKeys(field);field.onclick=()=>showKeys(field);
    field.onkeydown=e=>{if(e.key==='Enter'||e.key==='Escape')hideKeys()};
  }
  document.addEventListener('pointerdown',e=>{if(keyTarget&&!e.target.closest('.field-box,#keyboard,.auth-card button'))hideKeys()},true);
  function confirmState(title,next){
    hideKeys();$('confirmTitle').textContent=title;openOverlay($('confirmation'));
    $('confirmNext').onclick=()=>{state.authMode='login';$('inputPass').value='';syncAuthUI();goScreen(next)};
  }
  $('allowCam').onclick=()=>{state.cam.manualSample=false;goScreen('screen-camera');connectLiveCamera(true)};
  function reviewShot(){
    const p=getPhotoById(state.cam.lastCapturedId);
    if(!p){goScreen('screen-album');return}
    $('reviewImg').src=p.src;$('reviewImg').style.filter=buildEditsFilter(p.edits);$('reviewName').textContent=getPhotoTitle(p);
    goScreen('screen-review');
  }
  $('reviewBack').onclick=$('returnCam').onclick=()=>goScreen('screen-camera');
  $('reviewEdit').onclick=()=>openPhotoInEditor(state.cam.lastCapturedId);
  let demoTime=0,demoFrame=0,demoReturn='screen-album';
  const segment=[68,69,70].map(delay12),end=segment.reduce((a,b)=>a+b);
  function holdDemo(hold){
    $('guidePreview').classList.toggle('hold',hold);
    $('comparisonLabel').textContent=state.lang==='ko'?(hold?'원본':'흑백 효과'):(hold?'原片':'黑白效果');
  }
  function updateDemo(){
    holdDemo(demoTime>=segment[0]&&demoTime<segment[0]+segment[1]);
    $('demoBar').value=demoTime/end;
    const ko = state.lang === 'ko';
    $('demoClock').textContent=(demoTime>=end?(ko?'재생 완료':'播放完毕'):demoFrame?(ko?'재생 중':'播放中'):demoTime?(ko?'일시정지':'暂停'):(ko?'대기 중':'待播放'))+'　　 0:0'+Math.round(5*demoTime/end)+' / 0:05';
    $('playDemo').textContent=demoTime>=end?(ko?'다시 재생':'重新播放'):demoFrame?(ko?'일시정지':'暂停演示'):demoTime?(ko?'계속 재생':'继续播放'):(ko?'시연 재생':'播放演示');
  }
  function pauseDemo(){cancelAnimationFrame(demoFrame);demoFrame=0;updateDemo()}
  $('tutorial').onclick=()=>{demoReturn=state.screen;demoTime=0;pauseDemo();goScreen('screen-demo')};
  $('demoBack').onclick=()=>{pauseDemo();goScreen(demoReturn);openGuide()};
  $('playDemo').onclick=()=>{
    if(demoFrame){pauseDemo();return}
    if(demoTime>=end)demoTime=0;
    const start=performance.now()-demoTime;
    function frame(now){demoTime=Math.min(end,now-start);demoFrame=demoTime>=end?0:requestAnimationFrame(frame);updateDemo()}
    demoFrame=requestAnimationFrame(frame);
  };
  $('guidePreview').onpointerdown=e=>{pauseDemo();$('guidePreview').setPointerCapture(e.pointerId);holdDemo(true)};
  $('guidePreview').onlostpointercapture=()=>holdDemo(false);
  $('btnGoLogin').addEventListener('click',()=>{$('inputPass').value=''});
  const iconPaths={btnOpenCamera:'M3 6h5l2-3h4l2 3h5v14H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',btnAddPhoto:'M15 4H3v16h18v-9 M4 18l5-6 3 3 2-2 6 6 M20 1v7 M16 5h8'};
  function albumIcons(){
    for(const [id,path] of Object.entries(iconPaths))$(id).insertAdjacentHTML('afterbegin','<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="'+path+'"/></svg>');
  }


  function updateAuto(){
    const n=+$('autoRange').value;getActivePhoto().edits.auto=n;
    $('autoText').textContent=(n>0?'+':'')+n+'%';renderEditorPhoto();
  }
  function updateRotate(){
    $('rotationText').textContent=(state.lang==='zh'?'顺时针 ':'시계 방향 ')+getActivePhoto().edits.rotate+'°';renderEditorPhoto();
  }
  $('autoRange').oninput=updateAuto;
  $('rotateClockwise').onclick=()=>{getActivePhoto().edits.rotate=(getActivePhoto().edits.rotate+90)%360;updateRotate()};
  $('restoreAngle').onclick=()=>{getActivePhoto().edits.rotate=0;updateRotate()};
  $('moreOriginal').onclick=()=>{closeOverlays();setComparing(true);$('editorStage').addEventListener('pointerup',()=>setComparing(false),{once:true})};
  let styleStart=null;
  function finishStyle(commit){
    if(styleStart){
      const p=getActivePhoto();
      if(commit&&p.edits.style!==styleStart.style)pushUndoSnapshot(styleStart);
      if(!commit)p.edits=styleStart;
    }
    styleStart=null;state.editor.tab='';renderEditorAll();
  }
  $('cancelStyle').onclick=()=>finishStyle(false);$('applyStyle').onclick=()=>finishStyle(true);
  for(const v of [1,2,3,4,5,6,7,8,9,'清空',0,'退格']){
    const key=document.createElement('button');key.textContent=v;
    key.onclick=()=>{
      const field=$('inputCustomSize');
      field.value=(v==='清空')?'':(v==='退格')?field.value.slice(0,-1):(field.value+v).slice(0,4);
      $('customSizeErr').style.display='none';$('customSizeBox').classList.remove('error');
    };
    $('numericPad').append(key);
  }
  $('inputCustomSize').onkeydown=e=>{if(e.key==='Enter')$('btnSaveCustomSize').click()};
  applyI18n();
})();
