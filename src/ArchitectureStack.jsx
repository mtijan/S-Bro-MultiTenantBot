const GEOMETRY = {
  face: 'M-179 -5 -9 -91 Q0 -95 9 -91 L179 -5 Q189 0 179 5 L9 91 Q0 95 -9 91 L-179 5 Q-189 0 -179 -5Z',
  lip: 'M-184 0 Q-184 2.5 -179 5 L-9 91 Q0 95 9 91 L179 5 Q184 2.5 184 0 V18 Q184 20.5 179 23 L9 109 Q0 113 -9 109 L-179 23 Q-184 20.5 -184 18Z',
  front: 'M-184 0 Q-184 2.5 -179 5 L-9 91 Q0 95 9 91 L179 5 Q184 2.5 184 0',
  pins: 'M-115 -68V14 M-23 -22V61 M0 -11V76 M98 -60V11',
  board: 'M-156 10 -118 -9H-93L-62 -25V-49 M-130 26 -100 11H-77L-50 -3V-35 M-107 38 -78 23H-61L-30 7V-6 M-77 53 -56 42V29L-17 9 M-53 65 -36 56V43L18 16V-11 M-28 78 -11 69V49L49 19V-26 M3 86 19 78V62L64 39V25L82 16V-10 M145 19 119 6V-5L87 -21',
  circuits: 'M-164 10 -133 -6H-109L-68 -27V-45 M-142 20 -121 10 -102 20 -81 10V-2L-47 -19 M-109 38 -86 26 -67 36 -49 27V10L-18 -5 M-83 51 -22 20V6 M-55 65 -33 54V40L0 23V6 M-26 79 11 60V44L33 33V8 M11 84 53 63V40L15 21 M83 51 65 42V25L48 16V-13 M111 37 77 20V-7L50 -21 M142 20 112 5H95L90 2V-26',
  ribbonFold: 'M8.5 36.4 30.4 24.3 55.5 27.6 33.6 39.7Z',
  ribbonBlade: 'M8.5 21.8 36.4 6.5 52.5 13.1 8.5 36.4Z',
  pinDots: [[-115, 14, 2.6], [-23, 61, 2.4], [0, 76, 2.6], [98, 11, 2.6]],
  flares: [[-115, -66], [-23, -20], [0, -9], [98, -58]],
  boardDots: [[-77, 11, 3], [-61, 23, 2.6], [64, 39, 3]],
  circuitDots: [[-102, 20, 3.1], [-67, 36, 3.1], [112, 5, 3.1]],
  callouts: [['01', 116], ['02', 237], ['03', 358]],
}

const THEMES = {
  dark: {
    prefix: 'sd',
    top: { color: '#ff004c', bloomFill: '#ff003c', bloomY: 0, bloomOpacity: '.7' },
    mid: {
      color: '#ff4b99', bloomY: 0, bloomOpacity: '.42', faceOpacity: '.9',
      boardGlow: 'url(#sd-mid-edge)', boardGlowWidth: '2', boardGlowOpacity: '.65',
      boardLine: '#ffb4df', boardLineWidth: '1', boardLineOpacity: '.78',
      linksColor: '#ff5086',
    },
    bot: {
      color: '#00eedd', bloomY: 0, bloomOpacity: '.55',
      circuitGlow: '#00ffed', circuitGlowWidth: '2', circuitGlowOpacity: '.65',
      circuitLine: '#8dfff5', circuitLineWidth: '1.05', circuitLineOpacity: '.84',
      linksColor: '#71fff6',
    },
    pinWidth: '2',
    pinHighlight: false,
    rimInner: { stroke: 'currentColor', opacity: '.38' },
    calloutDotStroke: null,
    topGrad: { cx: '.5', cy: '.34', r: '.68', stops: [[0, '#34001b'], ['.54', '#62001f'], ['.84', '#a50034'], [1, '#fc0c4c']] },
    midGrad: { x1: '0', y1: '.45', x2: '1', y2: '.55', stops: [[0, '#640331'], ['.38', '#350824'], ['.7', '#3b1039'], [1, '#6e3178']] },
    midEdgeGrad: [[0, '#ff245b'], ['.53', '#ff4793'], [1, '#e9a2ff']],
    botGrad: { cx: '.47', cy: '.3', r: '.74', stops: [[0, '#07202a'], ['.56', '#07383f'], ['.9', '#00615f'], [1, '#009e90']] },
    glass: [[0, 'white', '.62'], ['.025', '#08000c', '.28'], ['.14', '#0a0015', '.68'], ['.33', '#150015', '.64'], ['.46', '#050010', '.21'], ['.5', 'white', '.52'], ['.54', '#050010', '.18'], ['.7', '#0a000d', '.62'], ['.96', '#09000b', '.45'], [1, 'white', '.62']],
    shine: [[0, '.32'], ['.14', '0'], ['.46', '0'], ['.59', '.045'], ['.61', '0'], ['.86', '0'], [1, '.24']],
    ribbonTop: { x1: '0', y1: '.58', x2: '1', y2: '.42', stops: [[0, '#d4003e'], ['.3', '#ed0643'], ['.54', '#ff4673'], ['.84', '#d20038'], [1, '#ac002e']] },
    ribbonFold: { x1: '0', y1: '.6', x2: '1', y2: '.4', stops: [[0, '#de083d'], ['.48', '#65001c'], [1, '#cc003b']] },
    ribbonBottom: { x1: '0', y1: '.58', x2: '1', y2: '.42', stops: [[0, '#d4003e'], ['.3', '#ed0643'], ['.54', '#ff4673'], ['.84', '#d20038'], [1, '#ac002e']] },
  },
  light: {
    prefix: 'sl',
    top: { color: '#8c42ff', bloomFill: 'currentColor', bloomY: 5, bloomOpacity: '.72' },
    mid: {
      color: undefined, bloomY: 4, bloomOpacity: '.82', faceOpacity: '.93',
      boardGlow: '#30308c', boardGlowWidth: '3.4', boardGlowOpacity: '.46',
      boardLine: 'white', boardLineWidth: '1.35', boardLineOpacity: '1',
      linksColor: '#8943ff',
    },
    bot: {
      color: '#00ccb8', bloomY: 6, bloomOpacity: '.72',
      circuitGlow: '#008474', circuitGlowWidth: '3', circuitGlowOpacity: '.58',
      circuitLine: 'white', circuitLineWidth: '1.3', circuitLineOpacity: '1',
      linksColor: '#00bfa8',
    },
    pinWidth: '2.4',
    pinHighlight: true,
    rimInner: { stroke: 'white', opacity: '.72' },
    calloutDotStroke: 'white',
    topGrad: { cx: '.48', cy: '.28', r: '.74', stops: [[0, '#efe7ff'], ['.58', '#ceafff'], ['.9', '#b085ff'], [1, '#9462ff']] },
    midGrad: { x1: '0', y1: '0', x2: '1', y2: '0', stops: [[0, '#27d891'], ['.25', '#57e6ae'], ['.46', '#83d8db'], ['.65', '#a7a3fb'], [1, '#9750f6']] },
    midEdgeGrad: [[0, '#00b769'], ['.24', '#0ade87'], ['.45', '#36cdc7'], ['.67', '#8072ff'], [1, '#8624ff']],
    botGrad: { cx: '.45', cy: '.24', r: '.8', stops: [[0, '#098e98'], ['.56', '#28cbbf'], ['.86', '#50e6d5'], [1, '#1ed2c2']] },
    glass: [[0, 'white', '.8'], ['.04', 'white', '.12'], ['.19', '#201159', '.23'], ['.39', '#150038', '.12'], ['.47', 'white', '.12'], ['.5', 'white', '.78'], ['.54', 'white', '.1'], ['.69', '#11163e', '.18'], ['.95', '#2c1959', '.12'], [1, 'white', '.8']],
    shine: [[0, '.7'], ['.14', '0'], ['.44', '0'], ['.58', '.23'], ['.6', '0'], ['.86', '0'], [1, '.42']],
    ribbonTop: { x1: '0%', y1: '57%', x2: '100%', y2: '43%', stops: [[0, '#7748E4'], ['0.23', '#7748E4'], ['0.46', '#A783FF'], ['0.72', '#7748E4'], [1, '#4B2EAC']] },
    ribbonFold: { x1: '0%', y1: '50%', x2: '100%', y2: '50%', stops: [[0, '#6C44D9'], ['0.46', '#36187A'], ['0.82', '#5029A4'], [1, '#6C44D9']] },
    ribbonBottom: { x1: '0%', y1: '62%', x2: '100%', y2: '38%', stops: [[0, '#7748E4'], ['0.32', '#A783FF'], ['0.6', '#7748E4'], ['0.86', '#4B2EAC'], [1, '#7748E4']] },
  },
}

function renderStops(stops) {
  return stops.map(([offset, color, opacity]) => (
    <stop key={offset} offset={offset || undefined} stopColor={color} stopOpacity={opacity} />
  ))
}

export default function ArchitectureStack({ dark, active, onHover, onToggle }) {
  const theme = dark ? THEMES.dark : THEMES.light
  const id = name => `${theme.prefix}-${name}`
  const ref = name => `#${id(name)}`
  const url = name => `url(#${id(name)})`

  const planeProps = layer => ({
    className: active === layer ? 'stack-plane is-active' : 'stack-plane',
    onMouseEnter: () => onHover(layer),
    onMouseLeave: () => onHover(null),
    onClick: () => onToggle(layer),
  })

  return (
    <svg
      className={active ? 'stack-svg has-active' : 'stack-svg'}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 440 488"
      width="440"
      height="488"
      aria-hidden="true"
    >
      <defs>
        <filter id={id('bloom')} x="-50%" y="-70%" width="200%" height="240%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={id('glow')} x="-40%" y="-60%" width="180%" height="220%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <radialGradient id={id('top')} cx={theme.topGrad.cx} cy={theme.topGrad.cy} r={theme.topGrad.r}>
          {renderStops(theme.topGrad.stops)}
        </radialGradient>
        <linearGradient id={id('mid')} x1={theme.midGrad.x1} y1={theme.midGrad.y1} x2={theme.midGrad.x2} y2={theme.midGrad.y2}>
          {renderStops(theme.midGrad.stops)}
        </linearGradient>
        <linearGradient id={id('mid-edge')} x2="1" y2="0">
          {renderStops(theme.midEdgeGrad)}
        </linearGradient>
        <radialGradient id={id('bot')} cx={theme.botGrad.cx} cy={theme.botGrad.cy} r={theme.botGrad.r}>
          {renderStops(theme.botGrad.stops)}
        </radialGradient>
        <linearGradient id={id('glass')} x2="1" y2="0">
          {renderStops(theme.glass)}
        </linearGradient>
        <linearGradient id={id('shine')} x1=".06" y1=".2" x2=".94" y2=".8">
          {theme.shine.map(([offset, opacity]) => (
            <stop key={offset} offset={offset || undefined} stopColor="white" stopOpacity={opacity} />
          ))}
        </linearGradient>
        <linearGradient id={id('ribbon-top')} x1={theme.ribbonTop.x1} y1={theme.ribbonTop.y1} x2={theme.ribbonTop.x2} y2={theme.ribbonTop.y2}>
          {renderStops(theme.ribbonTop.stops)}
        </linearGradient>
        <linearGradient id={id('ribbon-fold')} x1={theme.ribbonFold.x1} y1={theme.ribbonFold.y1} x2={theme.ribbonFold.x2} y2={theme.ribbonFold.y2}>
          {renderStops(theme.ribbonFold.stops)}
        </linearGradient>
        <linearGradient id={id('ribbon-bot')} x1={theme.ribbonBottom.x1} y1={theme.ribbonBottom.y1} x2={theme.ribbonBottom.x2} y2={theme.ribbonBottom.y2}>
          {renderStops(theme.ribbonBottom.stops)}
        </linearGradient>

        <path id={id('face')} d={GEOMETRY.face} />
        <path id={id('lip')} d={GEOMETRY.lip} />
        <path id={id('front')} fill="none" d={GEOMETRY.front} />
        <g id={id('edge')}>
          <use href={ref('lip')} fill="currentColor" opacity=".82" />
          <use href={ref('lip')} fill={url('glass')} stroke="currentColor" />
          <use href={ref('front')} y="18" stroke="currentColor" strokeWidth="2.5" filter={url('glow')} />
          <use href={ref('front')} y="18" stroke="white" strokeOpacity=".48" strokeWidth=".9" />
          <path d="M-184 0V18 M0 93V111 M184 0V18" stroke="white" strokeOpacity=".72" strokeWidth="1.6" />
        </g>
        <g id={id('rim')} fill="none">
          <use href={ref('face')} fill={url('shine')} stroke="currentColor" strokeWidth="7" filter={url('glow')} opacity=".8" />
          <use href={ref('face')} stroke="currentColor" strokeWidth="2.7" />
          <use href={ref('face')} stroke="white" strokeOpacity=".7" strokeWidth=".95" />
          <use href={ref('face')} transform="scale(.936)" stroke={theme.rimInner.stroke} opacity={theme.rimInner.opacity} strokeWidth=".8" />
          <use href={ref('front')} stroke="currentColor" strokeWidth="11" filter={url('bloom')} opacity=".85" />
          <use href={ref('front')} stroke="white" strokeOpacity=".7" strokeWidth="1.25" />
        </g>
        <g id={id('flare')}>
          <circle r="9" fill="currentColor" opacity=".72" filter={url('glow')} />
          <circle r="3.4" fill="#fff" />
          <path d="M-16 0H16 M0 -12V12" stroke="#fff" opacity=".6" strokeWidth=".8" />
        </g>
        <g id={id('pins')} fill="none" stroke="currentColor" strokeWidth={theme.pinWidth}>
          <path d={GEOMETRY.pins} />
          <g fill="white" stroke="none">
            {GEOMETRY.pinDots.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx || undefined} cy={cy} r={r} />)}
          </g>
        </g>
        <g id={id('links')}>
          <use href={ref('pins')} filter={url('glow')} />
          <use href={ref('pins')} />
          {theme.pinHighlight && <use href={ref('pins')} color="#fff" opacity=".74" />}
          {GEOMETRY.flares.map(([x, y]) => <use key={`${x}-${y}`} href={ref('flare')} x={x || undefined} y={y} />)}
        </g>
        <g id={id('board')} fill="none" strokeLinejoin="round">
          <path d={GEOMETRY.board} />
          {GEOMETRY.boardDots.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
        </g>
        <g id={id('circuits')} fill="none">
          <path d={GEOMETRY.circuits} />
          {GEOMETRY.circuitDots.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
        </g>
        <g id={id('callout')}>
          <path d="M0 0 47 -36H78" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <circle r={theme.calloutDotStroke ? '3.8' : '3.7'} fill="currentColor" stroke={theme.calloutDotStroke || undefined} strokeWidth={theme.calloutDotStroke ? '1.35' : undefined} />
        </g>
      </defs>

      <g transform="translate(212 356)" color={theme.bot.color} {...planeProps('03')}>
        <g className="stack-plane-inner">
          <use href={ref('lip')} fill="currentColor" y={theme.bot.bloomY || undefined} opacity={theme.bot.bloomOpacity} filter={url('bloom')} />
          <use href={ref('face')} fill={url('bot')} />
          <use href={ref('circuits')} stroke={theme.bot.circuitGlow} strokeWidth={theme.bot.circuitGlowWidth} opacity={theme.bot.circuitGlowOpacity} filter={url('glow')} />
          <use href={ref('circuits')} stroke={theme.bot.circuitLine} strokeWidth={theme.bot.circuitLineWidth} opacity={theme.bot.circuitLineOpacity} />
          <use href={ref('edge')} />
          <use href={ref('rim')} />
          <use href={ref('links')} color={theme.bot.linksColor} />
        </g>
      </g>

      <g transform="translate(212 235)" color={theme.mid.color} {...planeProps('02')}>
        <g className="stack-plane-inner">
          <use href={ref('lip')} fill={url('mid-edge')} y={theme.mid.bloomY || undefined} opacity={theme.mid.bloomOpacity} filter={url('bloom')} />
          <use href={ref('face')} fill={url('mid')} opacity={theme.mid.faceOpacity} />
          <use href={ref('board')} stroke={theme.mid.boardGlow} strokeWidth={theme.mid.boardGlowWidth} opacity={theme.mid.boardGlowOpacity} filter={url('glow')} />
          <use href={ref('board')} stroke={theme.mid.boardLine} strokeWidth={theme.mid.boardLineWidth} opacity={theme.mid.boardLineOpacity} />
          {dark ? (
            <>
              <use href={ref('edge')} color="#c53887" />
              <use href={ref('lip')} fill={url('mid-edge')} opacity=".22" />
              <use href={ref('face')} fill={url('shine')} stroke={url('mid-edge')} strokeWidth="5" filter={url('glow')} />
              <use href={ref('face')} fill="none" stroke={url('mid-edge')} strokeWidth="2.5" />
              <use href={ref('front')} stroke="white" strokeOpacity=".69" />
            </>
          ) : (
            <>
              <use href={ref('lip')} fill={url('mid-edge')} />
              <use href={ref('lip')} fill={url('glass')} stroke={url('mid-edge')} />
              <use href={ref('front')} y="18" stroke={url('mid-edge')} strokeWidth="3" filter={url('glow')} />
              <use href={ref('front')} y="18" stroke="white" strokeOpacity=".68" />
              <path d="M-184 0V18 M0 93V111 M184 0V18" stroke="white" strokeWidth="1.6" />
              <use href={ref('face')} fill={url('shine')} stroke={url('mid-edge')} strokeWidth="7" filter={url('glow')} />
              <use href={ref('face')} fill="none" stroke={url('mid-edge')} strokeWidth="2.8" />
              <use href={ref('face')} fill="none" stroke="white" strokeWidth="1" />
              <use href={ref('front')} stroke="white" strokeWidth="1.35" />
            </>
          )}
          <use href={ref('links')} color={theme.mid.linksColor} />
        </g>
      </g>

      <g transform="translate(212 114)" color={theme.top.color} {...planeProps('01')}>
        <g className="stack-plane-inner">
          <use href={ref('lip')} fill={theme.top.bloomFill} y={theme.top.bloomY || undefined} opacity={theme.top.bloomOpacity} filter={url('bloom')} />
          <use href={ref('face')} fill={url('top')} />
          <use href={ref('edge')} />
          <use href={ref('rim')} />
          <use href={ref('flare')} y="93" />
          <g transform="translate(-78 -72) scale(2.44 2.25)">
            <path fill={url('ribbon-fold')} d={GEOMETRY.ribbonFold} />
            <path fill={url('ribbon-top')} d={GEOMETRY.ribbonBlade} />
            <path transform="rotate(180 32 32)" fill={url('ribbon-bot')} d={GEOMETRY.ribbonBlade} />
          </g>
        </g>
      </g>

      {GEOMETRY.callouts.map(([layer, y]) => (
        <g
          key={layer}
          className={active === layer ? 'stack-callout is-active' : 'stack-callout'}
          transform={`translate(362 ${y})`}
        >
          <use href={ref('callout')} />
        </g>
      ))}
    </svg>
  )
}
