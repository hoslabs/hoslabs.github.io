const crystalAssembly = [
  ["모서리 원자구를 반투명 지지봉으로 연결해 큐브의 윤곽을 만듭니다.", "Connect the corner atoms with the translucent supports to outline the cube."],
  ["면 중심과 내부 원자구를 결합봉으로 연결하고, 완성된 유닛셀을 받침대 홈에 올립니다.", "Connect the face-center and interior atoms with the bond rods. Seat the finished model in the base."],
];

function crystalContents(atoms, siDie = false) {
  return [
    atoms,
    ["결합봉 16개와 반투명 모서리 지지봉 12개", "16 bond rods and 12 translucent edge supports"],
    ["150 × 100 × 10 mm 받침대와 1 cm³ 부피 모형", "150 × 100 × 10 mm display base and 1 cm³ volume replica"],
    ...(siDie ? [["5 × 5 mm 실리콘 다이", "5 × 5 mm silicon die"]] : []),
    ["학습 가이드", "Learning guide"],
  ];
}

const tetrahedralBonds = [
  "내부 원자 하나를 골라 주변 네 원자와 이루는 사면체 결합을 확인합니다.",
  "Choose an interior atom and trace its four tetrahedral bonds.",
];

export const kitContent = {
  "first-mosfet": {
    components: [
      ["실리콘 기판과 이산화규소 절연층을 나타낸 구조 모형", "A structure model showing the silicon substrate and silicon dioxide insulator"],
      ["알루미늄 게이트와 소스·드레인 접점 표현", "Representations of the aluminum gate and source and drain contacts"],
    ],
    assembly: [
      ["모형을 옆에서 보고 실리콘, 절연층, 게이트의 높이 순서를 따라갑니다.", "View the model from the side and trace the order of the silicon, insulator, and gate."],
      ["위에서 보며 게이트를 기준으로 소스와 드레인의 위치를 확인합니다.", "Look from above and locate the source and drain relative to the gate."],
    ],
  },
  "first-transistor": {
    components: [
      ["투명 C형 지지대와 쐐기를 누르는 굽은 스프링", "A clear C-shaped frame and a bent spring that presses down on the wedge"],
      ["쐐기 끝에서 나뉘는 두 금박 접점", "Two gold-foil contacts separated at the wedge tip"],
      ["저마늄 조각과 그 아래 금속 베이스 전극", "A germanium slab and the metal base electrode underneath"],
    ],
    assembly: [
      ["굽은 스프링이 쐐기에 힘을 가하는 위치를 찾습니다.", "Locate where the bent spring presses on the wedge."],
      ["쐐기 가장자리의 금박을 따라가 두 접점 끝이 저마늄에 닿는 위치를 비교합니다.", "Follow the gold foil along the wedge and compare where the two tips touch the germanium."],
    ],
  },
  "first-ic": {
    components: [
      ["저마늄 기판 위 집적 소자 모형", "Integrated circuit elements on a model of a germanium substrate"],
      ["회로 소자 간 금색 연결선 표현", "Gold-colored wires representing the links between elements"],
    ],
    assembly: [
      ["모형 위에서 회로 소자에 해당하는 영역을 찾습니다.", "Identify the regions in the model that represent circuit elements."],
      ["금선을 하나씩 따라가 각 영역이 어디로 연결되는지 기록합니다.", "Trace the gold wires and record which regions they connect."],
    ],
  },
  "floating-gate-memory": {
    components: [
      ["제어 게이트와 플로팅 게이트", "Control gate and floating gate"],
      ["위·아래 절연층과 소자 바닥 모형", "Upper and lower insulating layers and the model device body"],
    ],
    assembly: [
      ["소자 바닥 위에 아래 절연층, 플로팅 게이트, 위 절연층을 차례로 놓습니다.", "Arrange the lower insulator, floating gate, and upper insulator above the device body."],
      ["제어 게이트를 맨 위에 놓고 두 게이트 사이의 절연층을 확인합니다.", "Place the control gate on top and locate the insulator separating the two gates."],
    ],
  },
  "single-crystal-si": {
    goals: [tetrahedralBonds, ["실물 다이와 확대 모형을 비교해 관찰하는 크기 범위를 구분합니다.", "Compare the real die with the enlarged model to relate their different scales."]],
    components: crystalContents(["실리콘 원자구 18개", "18 silicon atom pieces"], true),
    assembly: [...crystalAssembly, ["부피 모형과 실리콘 다이를 받침대의 각 자리에 놓습니다.", "Place the volume replica and silicon die in their matching positions on the base."]],
  },
  "single-crystal-ge": {
    goals: [tetrahedralBonds, ["Si와 Ge에서 결정 구조가 같고 격자 간격이 어떻게 다른지 모형으로 비교합니다.", "Compare the crystal arrangement and lattice spacing of the Si and Ge models."]],
    components: crystalContents(["저마늄 원자구 18개", "18 germanium atom pieces"]),
    assembly: crystalAssembly,
  },
  "single-crystal-gaas": {
    goals: [tetrahedralBonds, ["갈륨과 비소가 차지하는 자리를 찾아 섬아연광 구조의 두 원소 배열을 확인합니다.", "Locate the gallium and arsenic sites to identify the two atomic arrangements in zinc blende."]],
    components: crystalContents(["갈륨 원자구 14개와 비소 원자구 4개", "14 gallium atom pieces and 4 arsenic atom pieces"]),
    assembly: crystalAssembly,
  },
  "single-crystal-4h-sic": {
    goals: [
      ["4H-SiC의 반복 단위를 이루는 Si–C 이중층 네 개의 적층 순서를 설명합니다.", "Describe the stacking sequence of the four Si–C bilayers in the 4H-SiC repeat unit."],
      ["이 적층 구조를 입방정 단결정 모형과 비교합니다.", "Compare this stacking pattern with a cubic crystal model."],
    ],
    components: [
      ["4H-SiC 단결정 시편", "Single-crystal 4H-SiC specimen"],
      ["150 × 100 × 10 mm 받침대 (예정)", "150 × 100 × 10 mm display base (planned)"],
    ],
    assembly: [
      ["시편을 평평한 곳에 놓고 표면을 관찰합니다.", "Place the specimen on a flat surface and examine its face."],
      ["4H-SiC 구조를 참고해 Si–C 이중층 네 개로 이루어진 반복 단위를 그려 봅니다.", "Use a reference for the 4H-SiC crystal structure to sketch its four-bilayer repeat unit."],
    ],
  },
  "single-crystal-inp": {
    goals: [tetrahedralBonds, ["인듐과 인의 원자 배열을 GaAs의 섬아연광 구조와 비교합니다.", "Compare the arrangement of indium and phosphorus with the zinc blende structure of GaAs."]],
    components: crystalContents(["인듐 원자구 14개와 인 원자구 4개", "14 indium atom pieces and 4 phosphorus atom pieces"]),
    assembly: crystalAssembly,
  },
  "mos2-monolayer": {
    goals: [
      ["위쪽 황층과 아래쪽 황층 사이에 몰리브덴층이 놓이는 S–Mo–S 배열을 설명합니다.", "Describe the S–Mo–S arrangement, with a molybdenum plane between two sulfur planes."],
      ["몰리브덴 원자 하나에 연결된 황 원자 여섯 개를 찾아 단층의 결합 구조를 확인합니다.", "Find the six sulfur atoms bonded to a molybdenum atom within the sheet."],
    ],
    components: [
      ["몰리브덴 원자구 9개", "9 molybdenum atom pieces"],
      ["황 원자구 30개 · 소켓 1개형 14개, 2개형 8개, 3개형 8개", "30 sulfur atom pieces (14 single-socket, 8 two-socket, and 8 three-socket)"],
      ["Mo–S 결합봉 54개와 안착 홈 15개가 있는 받침대", "54 Mo–S bond rods and a display base with 15 recesses"],
    ],
    assembly: [
      ["황 원자구 15개를 받침대 홈에 배치하며 소켓 방향을 확인합니다.", "Use the 15 recesses to position the bottom sulfur atoms and check their socket directions."],
      ["아래쪽 황 원자와 몰리브덴을 연결한 뒤 위쪽 황 원자 15개를 같은 위치에 맞춰 연결합니다.", "Connect the lower sulfur atoms to the molybdenum atoms, then attach the 15 upper sulfur atoms above the matching positions."],
    ],
  },
  mosfet: {
    components: [
      ["실리콘 기판과 소스·드레인 부품", "Silicon substrate, source, and drain pieces"],
      ["투명 게이트 절연층과 게이트 부품", "Transparent gate insulator and gate piece"],
    ],
    assembly: [
      ["기판 위에 소스와 드레인을 놓고 그 사이의 채널 자리를 찾습니다.", "Place the source and drain on the substrate and locate the channel between them."],
      ["채널 위에 투명 절연층을 놓고 게이트를 얹습니다.", "Layer the transparent insulator over the channel and place the gate on top."],
    ],
  },
  measurement: {
    components: [
      ["MOSFET 실습 모형", "MOSFET model for measurement activities"],
      ["게이트·소스·드레인 연결부가 있는 실습 받침", "Measurement dock with gate, source, and drain connectors"],
    ],
    assembly: [
      ["실습 받침에 소자를 올리고 G·S·D 단자 표시를 찾아 연결 위치를 정합니다.", "Set the device on its dock and match the labeled G, S, and D terminals."],
      ["실습 회로를 연결한 뒤 G 전압과 D 전류의 측정값을 짝지어 기록합니다.", "With the measurement circuit connected, record each gate voltage and its corresponding drain current."],
    ],
  },
  dram: {
    alt: ["하늘색 비트라인, 빨간색 워드라인과 원통형 커패시터의 단면이 보이는 1T1C DRAM 모형", "1T1C DRAM model with a light blue bit line, a red word line and a cutaway cylindrical capacitor"],
    goals: [
      ["접근 트랜지스터와 저장 커패시터의 역할을 구분합니다.", "Distinguish the roles of the access transistor and storage capacitor."],
      ["워드라인이 셀을 선택한 뒤 비트라인에서 저장 노드까지 전하의 경로를 추적합니다.", "Trace the charge path from the bit line to the storage node when the word line selects the cell."],
    ],
    components: [
      ["1T1C 구조의 접근 트랜지스터와 적층 커패시터 모형", "1T1C model showing one access transistor and one stacked capacitor"],
      ["워드라인, 비트라인, 저장 노드 연결부 표현", "Representations of the word line, bit line, and storage-node connections"],
    ],
    assembly: [
      ["모형에서 워드라인에 연결된 트랜지스터 게이트를 찾습니다.", "Identify the transistor gate connected to the word line."],
      ["트랜지스터의 한쪽에서 비트라인을, 다른 쪽에서 저장 커패시터로 이어지는 연결을 찾습니다.", "Trace one side of the transistor to the bit line and the other to the storage capacitor."],
    ],
  },
  flash: {
    components: [
      ["ONO 적층을 나타내는 산화막·질화막·산화막 부품", "Oxide, nitride, and oxide pieces representing the ONO stack"],
      ["소스·게이트·드레인 연결부를 갖춘 셀 모형", "Cell model with source, gate, and drain connections"],
    ],
    assembly: [
      ["채널 위에 산화막–질화막–산화막 순으로 층을 놓습니다.", "Place the three layers over the channel in oxide–nitride–oxide order."],
      ["게이트를 얹은 뒤 질화막 저장층과 소스·게이트·드레인의 위치를 확인합니다.", "Fit the gate, then locate the nitride storage layer and the source, gate, and drain."],
    ],
  },
  finfet: {
    components: [
      ["실리콘 핀이 하나 또는 두 개 솟은 기판과 소자분리막(STI)", "A substrate with one or two silicon fins and a shallow trench isolation (STI) insert"],
      ["핀마다 따로 끼우는 소스와 드레인 한 쌍", "One removable source and drain pair per fin"],
      ["게이트 절연막과 측벽 스페이서를 합친 반투명 부품, 게이트 한 개", "A translucent gate insulator with sidewall spacers and one gate"],
    ],
    assembly: [
      ["흰색 소자분리막의 구멍을 핀에 맞춰 내린 뒤 반투명 부품을 핀 중앙에 씌웁니다.", "Lower the white STI insert over the fins, then fit the translucent piece over the center of the channel."],
      ["핀마다 왼쪽에 소스(S), 오른쪽에 드레인(D)을 끼웁니다. 2핀 모형은 뒤쪽 핀부터 조립합니다.", "Fit the source (S) on the left and the drain (D) on the right of each fin. On the two-fin model, start with the rear fin."],
      ["빨간 게이트를 수평으로 내리면서 각 핀의 윗면과 양쪽 옆면을 어떻게 감싸는지 관찰합니다.", "Lower the red gate evenly and observe how it wraps around the top and both sides of each fin."],
    ],
  },
  hbm: {
    alt: ["공통 인터포저 위에 왼쪽 SoC와 오른쪽 12단 HBM4 스택을 올린 조립 모형", "Assembled model with a SoC on the left and a 12-high HBM4 stack on the right, sharing an interposer"],
    goals: [
      ["SoC와 HBM 스택이 공통 인터포저를 통해 연결되는 구조를 설명합니다.", "Explain how a shared interposer connects the SoC and HBM stack."],
      ["다이를 수직으로 관통하는 TSV와 인접한 다이 사이의 접합부를 구분합니다.", "Distinguish TSVs through the dies from the bonds between adjacent dies."],
    ],
    components: [
      ["BGA 받침, 패키지 기판, C4 범프 받침, 정렬 키 2개, 인터포저와 RDL 삽입판", "BGA carrier, package substrate, C4 bump carrier, two alignment keys, interposer, and RDL insert"],
      ["SoC, 로직 베이스 다이, DRAM 다이 12장, 탈착식 언더필 단면 패널", "SoC, logic base die, 12 DRAM dies, and a removable underfill panel"],
      ["TSV 위치를 보여주는 모서리 정렬 핀 4개", "Four corner alignment pins representing TSVs"],
    ],
    assembly: [
      ["관찰 활동에서 DRAM 다이의 층을 구분하고, 한 층의 신호가 다른 층으로 이어지는 경로를 따라갑니다.", "In the viewing activity, identify the DRAM die layers and trace a signal path from one layer to another."],
    ],
  },
  "3d-nand-flash": {
    goals: [
      ["수직 채널을 따라 여러 메모리 셀이 연결되어 하나의 NAND 스트링을 이루는 방식을 설명합니다.", "Explain how multiple memory cells along a vertical channel form one NAND string."],
      ["계단형 구조에서 각 접점이 어느 워드라인 층에 연결되는지 구분합니다.", "Identify which word-line layer each staircase contact connects to."],
    ],
    components: [
      ["수직 채널, 워드라인 적층, 계단형 접점 구조를 모형으로 표현할 예정입니다. 부품과 수량은 설계 후 확정합니다.", "The model will show the vertical channel, word-line stack, and staircase contacts. Parts and quantities will be confirmed after design."],
    ],
    assembly: [
      ["수직 채널과 워드라인이 만나는 높이에서 메모리 셀 하나를 찾습니다.", "Locate one memory cell where a word line crosses the vertical channel."],
      ["계단형 접점 하나를 골라 해당 워드라인을 따라 메모리 셀까지 연결 경로를 확인합니다.", "Choose a staircase contact and trace its word line to a memory cell."],
    ],
    reference: {
      url: "https://newsroom.lamresearch.com/Tech-Brief-Memory-Grows-Up-with-3D-NAND",
      label: ["Lam Research의 3D NAND 기술 자료", "Lam Research’s 3D NAND tech brief"],
    },
  },
  inverter: {
    components: [
      ["PMOS와 NMOS 모형", "PMOS and NMOS models"],
      ["입력·출력·전원 연결 막대", "Input, output, and power connection bars"],
    ],
    assembly: [
      ["PMOS를 위에, NMOS를 아래에 두고 두 게이트를 입력, 두 드레인을 출력에 연결합니다.", "Place PMOS above NMOS, connect both gates to the input, and connect both drains to the output."],
      ["PMOS 소스를 VDD에, NMOS 소스를 GND에 연결한 뒤 입력별 전류 경로를 확인합니다.", "Connect the PMOS source to VDD and the NMOS source to GND, then trace the path for each input."],
    ],
  },
  cmos: {
    components: [
      ["복수의 PMOS·NMOS 모형", "Multiple PMOS and NMOS models"],
      ["논리 회로를 배선하는 입력·출력·전원 연결 막대", "Input, output, and supply bars for wiring logic circuits"],
    ],
    assembly: [
      ["NAND는 NMOS를 직렬, PMOS를 병렬로 연결합니다.", "For NAND, connect the NMOS devices in series and the PMOS devices in parallel."],
      ["NOR는 NMOS를 병렬, PMOS를 직렬로 배치하고 각 입력 조합의 출력을 확인합니다.", "For NOR, arrange NMOS in parallel and PMOS in series, then check the output for each input combination."],
    ],
  },
};
