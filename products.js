export const products = {
  history: {
    image: "assets/first-mosfet.webp?v=0.8.8",
    reference: "https://www.computerhistory.org/siliconengine/metal-oxide-semiconductor-mos-transistor-demonstrated/",
    alt: ["최초의 MOSFET 구조를 재현한 입체 모형", "A three-dimensional model of the first MOSFET"],
    points: [
      ["소스·드레인 접점과 알루미늄 게이트의 배치를 관찰합니다.", "Observe the layout of the source and drain contacts and the aluminum gate."],
      ["게이트와 실리콘 기판 사이의 이산화규소 절연층을 살펴봅니다.", "Identify the silicon dioxide insulator between the gate and the silicon substrate."],
      ["MOSFET 조립 키트와 비교해 각 부품의 역할을 찾습니다.", "Compare this model with the assembly kit to identify corresponding parts."],
    ],
  },
  "first-transistor": {
    image: "assets/first-transistor.webp?v=20261207-4",
    reference: "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/",
    alt: ["투명 C형 지지대, 굽은 스프링, 저마늄에 닿는 두 금박 접점을 재현한 최초의 점접촉 트랜지스터 모형", "Model of the first point-contact transistor with a clear C-shaped frame, bent spring, and two gold-foil contacts on germanium"],
    points: [
      ["존 바딘과 월터 브래튼이 벨 연구소에서 만든 점접촉 트랜지스터의 구조를 살펴봅니다.", "Examine the point-contact device built by John Bardeen and Walter Brattain at Bell Labs."],
      ["플라스틱 쐐기가 저마늄 표면에 가깝게 배치된 두 금 접점을 어떻게 지지하는지 관찰합니다.", "See how a plastic wedge holds two closely spaced gold contacts against the germanium surface."],
      ["한 접점의 전기 신호가 다른 접점에 흐르는 전류를 바꾸어 신호를 증폭하는 원리를 알아봅니다.", "Explore how a signal at one contact controls current at the other, allowing amplification."],
    ],
  },
  "first-ic": {
    image: "assets/first-ic.webp",
    reference: "https://www.computerhistory.org/revolution/story/276",
    alt: ["저마늄 기판 위 회로 소자와 금선 연결을 보여 주는 잭 킬비의 초기 집적회로 모형", "A model of Jack Kilby’s early integrated circuit showing elements and gold wires on a germanium substrate"],
    points: [
      ["텍사스 인스트루먼츠에서 잭 킬비가 시연한 위상천이 발진기 구조를 살펴봅니다.", "Examine the phase-shift oscillator that Jack Kilby demonstrated at Texas Instruments."],
      ["저마늄 한 조각에 트랜지스터와 커패시터, 저항에 해당하는 영역이 어떻게 집적됐는지 살펴봅니다.", "See how a transistor, a capacitor, and regions that acted as resistors shared a single piece of germanium."],
      ["회로 소자를 연결한 가는 금선을 관찰합니다.", "Observe the fine gold wires connecting circuit elements."],
    ],
  },
  "floating-gate-memory": {
    image: "assets/floating-gate-memory.webp",
    reference: "https://www.nokia.com/bell-labs/publications-and-media/publications/bstj-briefs-a-floating-gate-and-its-application-to-memory-devices/",
    alt: ["제어 게이트, 위쪽 절연층, 플로팅 게이트, 아래쪽 절연층을 분리해 보여 주는 1967년 플로팅 게이트 메모리 개념 모형", "Exploded 1967 floating-gate memory concept model showing the control gate, upper insulator, floating gate, and lower insulator"],
    points: [
      ["분해 모형에서 제어 게이트를 찾고, 두 절연층 사이에 놓인 플로팅 게이트를 확인합니다.", "Use the exploded model to find the control gate and the floating gate between two insulating layers."],
      ["플로팅 게이트에 저장된 전하량에 따라 채널 전류가 달라지는 원리를 살펴봅니다.", "Explore how charge stored on the floating gate changes the channel current used to read the cell."],
      ["전하 포획형 플래시 셀 모형과 비교해 각 소자에서 전하가 저장되는 위치를 확인합니다.", "Compare it with the charge-trap flash cell model to identify where each device stores charge."],
    ],
  },
  mosfet: {
    image: "assets/nmos-layers.webp",
    componentColors: true,
    alt: ["주황색 소스와 드레인, 투명한 절연층, 남색 게이트를 분리해 보여 주는 평면형 nMOS 모형", "Exploded planar nMOS model showing orange source and drain, a clear insulator, and a navy gate"],
    points: [
      ["소스와 드레인 사이에서 채널이 형성되는 위치를 확인합니다.", "Find where the channel forms between the source and drain."],
      ["투명 절연층을 놓고 그 위에 게이트를 배치합니다.", "Place the gate above the transparent insulating layer."],
      ["게이트(G), 소스(S), 드레인(D) 단자의 위치와 역할을 구분합니다.", "Identify the location and purpose of the gate (G), source (S), and drain (D)."],
    ],
  },
  finfet: {
    image: "assets/finfet-structure.webp",
    componentColors: true,
    alt: ["주황색 소스와 드레인 사이로 이어진 청회색 실리콘 핀을 남색 게이트가 가로지르는 단일 핀 FinFET 구조도", "Single-fin FinFET diagram with a navy gate crossing a blue-gray silicon fin between the orange source and drain"],
    points: [
      ["실리콘 핀의 양 끝에서 소스와 드레인을 찾습니다.", "Find the source and drain at opposite ends of the silicon fin."],
      ["핀과 게이트 사이의 절연층을 따라가며 게이트가 핀의 윗면과 양쪽 측면을 감싸는 위치를 확인합니다.", "Trace the insulator between the fin and gate to see how the gate wraps over the top and down both sides."],
      ["평면형 MOSFET과 비교해 게이트가 채널을 제어하는 면이 어떻게 달라지는지 살펴봅니다.", "Compare the FinFET with a planar MOSFET to see which surfaces the gate uses to control the channel."],
    ],
  },
  measurement: {
    image: "assets/mosfet-measurement.webp",
    alt: ["nMOS 소자 모형과 계측기 연결 단자가 배치된 실습 받침", "A measurement dock with an nMOS model and test equipment connectors"],
    points: [
      ["MOSFET을 실습 받침에 장착하고 G·S·D 측정 단자를 구분합니다.", "Mount the MOSFET on the dock and identify the G, S, and D test terminals."],
      ["드레인 전압을 일정하게 두고, 게이트 전압을 바꾸면서 드레인 전류를 측정합니다.", "Hold the drain voltage constant and measure the drain current while varying the gate voltage."],
      ["측정값을 전달 특성 그래프로 나타내고 게이트 전압이 전류를 제어하는 원리를 설명합니다.", "Plot the transfer characteristic and explain how the gate voltage controls the current."],
    ],
  },
  inverter: {
    image: "assets/cmos-inverter.webp",
    alt: ["PMOS와 NMOS에 입력, 출력, 전원 배선 막대를 연결한 인버터 모형", "A CMOS inverter model with input, output, and power connections"],
    points: [
      ["PMOS와 NMOS의 게이트를 공통 입력에, 두 드레인을 공통 출력에 연결합니다.", "Connect both gates to the input and both drains to the output."],
      ["PMOS 소스를 VDD에, NMOS 소스를 GND에 연결합니다.", "Connect the PMOS source to VDD and the NMOS source to GND."],
      ["입력 0과 1에서 출력이 어느 전원으로 연결되는지 추적합니다.", "Trace which supply rail drives the output for each input state."],
    ],
  },
  cmos: {
    image: "assets/cmos-gates.webp",
    alt: ["여러 MOSFET을 연결한 CMOS 논리 회로 모형", "A CMOS logic circuit model with several connected MOSFETs"],
    points: [
      ["인버터에서 확인한 PMOS와 NMOS의 역할을 두 입력 회로에 적용합니다.", "Apply what you learned about PMOS and NMOS in an inverter to two-input circuits."],
      ["NAND와 NOR에서 트랜지스터의 직렬·병렬 연결을 비교합니다.", "Compare how NAND and NOR wire their transistors in series and parallel."],
      ["NAND와 NOR의 출력을 반전해 AND와 OR를 만들고 진리표를 비교합니다.", "Invert the NAND and NOR outputs to make AND and OR, then compare their truth tables."],
    ],
  },
  flash: {
    image: "assets/flash-cell.webp",
    alt: ["ONO 적층과 소스·게이트·드레인 연결 막대를 갖춘 플래시 셀 모형", "A flash cell model with an ONO stack and source, gate, and drain connectors"],
    points: [
      ["산화막–질화막–산화막(ONO)을 순서대로 쌓고 전하가 포획되는 질화막을 찾습니다.", "Assemble the oxide–nitride–oxide (ONO) stack and identify the charge-trapping nitride layer."],
      ["질화막에 저장된 전하가 트랜지스터의 문턱전압을 어떻게 바꾸는지 살펴봅니다.", "Explore how charge stored in the nitride changes the transistor’s threshold voltage."],
      ["프로그램·소거가 저장 상태를 바꾸는 과정과 읽기가 상태를 판별하는 과정을 구분합니다.", "Explain how programming and erasing change the stored state and how reading senses it."],
    ],
  },
};
