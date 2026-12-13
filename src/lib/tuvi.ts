import {
  addDays,
  lunarToSolar,
  solarToLunar,
  type LunarDate,
  type SolarDate,
} from "./lunar";

/** Dia ban BAT BIEN: index 0..11 theo chieu thuan Tý, Sửu, ..., Hợi. */
export const BRANCHES = [
  "Tý",
  "Sửu",
  "Dần",
  "Mão",
  "Thìn",
  "Tỵ",
  "Ngọ",
  "Mùi",
  "Thân",
  "Dậu",
  "Tuất",
  "Hợi",
] as const;
export const STEMS = [
  "Giáp",
  "Ất",
  "Bính",
  "Đinh",
  "Mậu",
  "Kỷ",
  "Canh",
  "Tân",
  "Nhâm",
  "Quý",
] as const;
export const HOUSES = [
  "Mệnh",
  "Phụ Mẫu",
  "Phúc Đức",
  "Điền Trạch",
  "Quan Lộc",
  "Nô Bộc",
  "Thiên Di",
  "Tật Ách",
  "Tài Bạch",
  "Tử Tức",
  "Phu Thê",
  "Huynh Đệ",
] as const;
export const BOARD_POSITIONS = [
  { branch: 5, row: 1, col: 1 }, // Ty
  { branch: 6, row: 1, col: 2 }, // Ngo
  { branch: 7, row: 1, col: 3 }, // Mui
  { branch: 8, row: 1, col: 4 }, // Than
  { branch: 4, row: 2, col: 1 }, // Thin
  { branch: 9, row: 2, col: 4 }, // Dau
  { branch: 3, row: 3, col: 1 }, // Mao
  { branch: 10, row: 3, col: 4 }, // Tuat
  { branch: 2, row: 4, col: 1 }, // Dan
  { branch: 1, row: 4, col: 2 }, // Suu
  { branch: 0, row: 4, col: 3 }, // Ty
  { branch: 11, row: 4, col: 4 }, // Hoi
] as const;

export type Gender = "male" | "female";
export type CalendarMode = "solar" | "lunar";
export type StarKind =
  | "main"
  | "good"
  | "bad"
  | "neutral"
  | "hoa"
  | "cycle"
  | "annual";
export type StarBrightness = "M" | "V" | "Đ" | "B" | "H";
export type Star = {
  name: string;
  kind: StarKind;
  brightness?: StarBrightness;
};
export type Palace = {
  branchIndex: number;
  branch: (typeof BRANCHES)[number];
  stem: (typeof STEMS)[number];
  house: (typeof HOUSES)[number];
  isThan: boolean;
  main: Star[];
  extra: Star[];
  cycles: Star[];
  annual: Star[];
  tuan: boolean;
  triet: boolean;
  daiHan: { from: number; to: number } | null;
  nguyetVan: number; // Tháng âm lịch (1–12) của năm đang xem
};
export type BirthInput = {
  name: string;
  calendar: CalendarMode;
  day: number;
  month: number;
  year: number;
  lunarLeap?: boolean;
  time: string;
  gender: Gender;
  viewYear: number;
  timeZone?: 7 | 8;
};
export type Chart = {
  name: string;
  solar: SolarDate;
  recordedSolar: SolarDate;
  shiftedLateZi: boolean;
  lunar: LunarDate;
  birthYear: string;
  menhChu: string; // Sao chủ Mệnh tra theo địa chi năm vận đang xem
  thanChu: string; // Sao chủ Thân tra theo địa chi năm vận đang xem
  viewYear: string;
  gender: Gender;
  hour: string;
  effectiveMonth: number;
  cuc: { element: string; number: number; label: string };
  menh: number;
  than: number;
  reversed: boolean;
  ageMu: number;
  currentDaiHan: number | null;
  currentTieuHan: number;
  palaces: Palace[];
};

/**
 * Độ sáng 14 chính tinh theo địa chi ĐỊA BÀN, không theo tên cung chức.
 * Cột được cố định đúng thứ tự BRANCHES:
 *          Tý  Sửu Dần Mão Thìn Tỵ  Ngọ Mùi Thân Dậu Tuất Hợi
 * Ký hiệu: M = Miếu, V = Vượng, Đ = Đắc, B = Bình, H = Hãm.
 * Quy ước tham chiếu: https://www.etuvi.vn/kien-thuc/mieu-vuong-dac-binh-ham/
 * Một số phái khác dùng bảng hơi khác; giữ riêng dữ liệu để tiện thay bảng.
 */
export const MAIN_STAR_BRIGHTNESS: Readonly<
  Record<string, ReadonlyArray<StarBrightness>>
> = {
  "Tử Vi": ["B", "Đ", "M", "B", "V", "M", "M", "Đ", "M", "B", "V", "B"],
  "Thiên Cơ": ["Đ", "Đ", "H", "M", "M", "V", "Đ", "Đ", "V", "M", "M", "H"],
  "Thái Dương": ["H", "Đ", "V", "V", "V", "M", "M", "Đ", "H", "H", "H", "H"],
  "Vũ Khúc": ["V", "M", "V", "Đ", "M", "H", "V", "M", "V", "Đ", "M", "H"],
  "Thiên Đồng": ["V", "H", "M", "Đ", "H", "Đ", "H", "H", "M", "H", "H", "Đ"],
  "Liêm Trinh": ["V", "Đ", "V", "H", "M", "H", "V", "Đ", "V", "H", "M", "H"],
  "Thiên Phủ": ["M", "B", "M", "B", "V", "Đ", "M", "Đ", "M", "B", "V", "Đ"],
  "Thái Âm": ["V", "Đ", "H", "H", "H", "H", "H", "Đ", "V", "M", "M", "M"],
  "Tham Lang": ["H", "M", "Đ", "H", "V", "H", "H", "M", "Đ", "H", "V", "H"],
  "Cự Môn": ["V", "H", "V", "M", "H", "H", "V", "H", "Đ", "M", "H", "Đ"],
  "Thiên Tướng": ["V", "Đ", "M", "H", "V", "Đ", "V", "Đ", "M", "H", "V", "Đ"],
  "Thiên Lương": ["V", "Đ", "V", "V", "M", "H", "M", "Đ", "V", "H", "M", "H"],
  "Thất Sát": ["M", "Đ", "M", "H", "H", "V", "M", "Đ", "M", "H", "H", "V"],
  "Phá Quân": ["M", "V", "H", "H", "Đ", "H", "M", "V", "H", "H", "Đ", "H"],
};

export const BRIGHTNESS_NAME: Readonly<Record<StarBrightness, string>> = {
  M: "Miếu",
  V: "Vượng",
  Đ: "Đắc",
  B: "Bình",
  H: "Hãm",
};

export function getMainStarBrightness(
  starName: string,
  branchIndex: number,
): StarBrightness | undefined {
  if (
    !Number.isInteger(branchIndex) ||
    branchIndex < 0 ||
    branchIndex >= BRANCHES.length
  )
    return undefined;
  return MAIN_STAR_BRIGHTNESS[starName]?.[branchIndex];
}

const mod = (x: number, n = 12) => ((x % n) + n) % n;
const indexOf = (branch: (typeof BRANCHES)[number]) => BRANCHES.indexOf(branch);

// Nap am luc thap hoa giap: tung cap 2 nam co mot hanh (tu Giap Ty den Quy Hoi).
const NAP_AM_ELEMENTS = [
  "Kim",
  "Hỏa",
  "Mộc",
  "Thổ",
  "Kim",
  "Hỏa",
  "Thủy",
  "Thổ",
  "Kim",
  "Mộc",
  "Thủy",
  "Thổ",
  "Hỏa",
  "Mộc",
  "Thủy",
  "Kim",
  "Hỏa",
  "Mộc",
  "Thổ",
  "Kim",
  "Hỏa",
  "Thủy",
  "Thổ",
  "Kim",
  "Mộc",
  "Thủy",
  "Thổ",
  "Hỏa",
  "Mộc",
  "Thủy",
] as const;
const CUC_NUMBER: Record<string, number> = {
  Thủy: 2,
  Mộc: 3,
  Kim: 4,
  Thổ: 5,
  Hỏa: 6,
};
const CUC_NAME: Record<string, string> = {
  Thủy: "Thủy nhị cục",
  Mộc: "Mộc tam cục",
  Kim: "Kim tứ cục",
  Thổ: "Thổ ngũ cục",
  Hỏa: "Hỏa lục cục",
};

/** 1984 Giap Ty -> 0; 2026 Binh Ngo -> 42. */
function yearStem(year: number): number {
  return mod(year + 6, 10);
}
function yearBranch(year: number): number {
  return mod(year + 8);
}
export function canChiYear(year: number): string {
  return `${STEMS[yearStem(year)]} ${BRANCHES[yearBranch(year)]}`;
}

function napAm(stemIndex: number, branchIndex: number): string {
  const index = Array.from({ length: 60 }, (_, i) => i).find(
    (i) => i % 10 === stemIndex && i % 12 === branchIndex,
  );
  if (index === undefined)
    throw new Error("Thiên can và địa chi không tạo thành một cặp hợp lệ.");
  return NAP_AM_ELEMENTS[Math.floor(index / 2)];
}

function palaceStem(yearStemIndex: number, branchIndex: number): number {
  // Ngu ho don: Giap/Ky -> Binh Dan, At/Canh -> Mau Dan, ...
  const danStem = [2, 4, 6, 8, 0][yearStemIndex % 5];
  return mod(danStem + mod(branchIndex - 2), 10);
}

/** Quy tac muon ngay chan tien, le lui de an Tu Vi. */
export function calculateTuViPosition(
  lunarDay: number,
  cucNumber: number,
): number {
  if (
    !Number.isInteger(lunarDay) ||
    lunarDay < 1 ||
    lunarDay > 30 ||
    ![2, 3, 4, 5, 6].includes(cucNumber)
  ) {
    throw new Error("Ngày âm hoặc số Cục không hợp lệ.");
  }
  const quotient = Math.ceil(lunarDay / cucNumber);
  const borrowed = quotient * cucNumber - lunarDay;
  return mod(2 + quotient - 1 + (borrowed % 2 === 0 ? borrowed : -borrowed));
}

/** Chom 6 sao Tu Vi + 8 sao Thien Phu (tong dung 14 sao). */
function placeFourteenStars(
  ziWei: number,
  add: (branch: number, name: string, kind: StarKind) => void,
): void {
  const tuViGroup: Array<[string, number]> = [
    ["Tử Vi", 0],
    ["Thiên Cơ", -1],
    ["Thái Dương", -3],
    ["Vũ Khúc", -4],
    ["Thiên Đồng", -5],
    ["Liêm Trinh", -8],
  ];
  const thienPhu = mod(4 - ziWei); // Doi xung qua truc Dan - Than
  const thienPhuGroup: Array<[string, number]> = [
    ["Thiên Phủ", 0],
    ["Thái Âm", 1],
    ["Tham Lang", 2],
    ["Cự Môn", 3],
    ["Thiên Tướng", 4],
    ["Thiên Lương", 5],
    ["Thất Sát", 6],
    ["Phá Quân", 10],
  ];
  for (const [name, offset] of tuViGroup)
    add(mod(ziWei + offset), name, "main");
  for (const [name, offset] of thienPhuGroup)
    add(mod(thienPhu + offset), name, "main");
}

// Bảng sao chủ Mệnh và sao chủ Thân theo ĐỊA CHI (12 cung).
// Bảng 12 chi theo thứ tự BRANCHES: Tý, Sửu, Dần, Mão, Thìn, Tỵ,
// Ngọ, Mùi, Thân, Dậu, Tuất, Hợi.
// Đối với phần thông tin năm vận, tra bảng bằng địa chi NĂM ĐANG XEM.
// Một số trường phái tra Mệnh chủ theo chi CUNG Mệnh: đó là quy tắc khác.
export const MENH_CHU_THEO_NAM_SINH: ReadonlyArray<string> = [
  "Tham Lang",
  "Cự Môn",
  "Lộc Tồn",
  "Văn Khúc",
  "Liêm Trinh",
  "Vũ Khúc",
  "Phá Quân",
  "Vũ Khúc",
  "Liêm Trinh",
  "Văn Khúc",
  "Lộc Tồn",
  "Cự Môn",
];

export const THAN_CHU_THEO_NAM_SINH: ReadonlyArray<string> = [
  "Linh Tinh",
  "Thiên Tướng",
  "Thiên Lương",
  "Thiên Đồng",
  "Văn Xương",
  "Thiên Cơ",
  "Hỏa Tinh",
  "Thiên Tướng",
  "Thiên Lương",
  "Thiên Đồng",
  "Văn Xương",
  "Thiên Cơ",
];

const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
// Thiên Trù an theo thiên can năm sinh, index theo BRANCHES (Tý=0...Hợi=11).
// Giáp Tỵ, Ất Ngọ, Bính Tý, Đinh Tỵ, Mậu Ngọ, Kỷ Thân,
// Canh Dần, Tân Ngọ, Nhâm Dậu, Quý Tuất.
const THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10] as const;
// Bo Quan Phuc (Thien Quan Quy Nhan, Thien Phuc Quy Nhan): an theo THIEN CAN
// nam SINH AM LICH, khong theo nam xem van. Tra theo thu tu STEMS:
// Giap, At, Binh, Dinh, Mau, Ky, Canh, Tan, Nham, Quy.
// Gia tri la chi so BRANCHES (Ty=0, Suu=1, ..., Hoi=11).
// Theo "Tu Vi Dau So Tan Bien", muc 8.24: Bo sao Quan Phuc.
const THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6] as const;
const THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5] as const;
// Bộ Cô - Quả an theo ĐỊA CHI NĂM SINH ÂM LỊCH (không phải năm xem).
// Chỉ số theo BRANCHES: Tý, Sửu, Dần, Mão, Thìn, Tỵ,
// Ngọ, Mùi, Thân, Dậu, Tuất, Hợi.
// Hợi/Tý/Sửu: Cô Dần, Quả Tuất; Dần/Mão/Thìn: Cô Tỵ, Quả Sửu;
// Tỵ/Ngọ/Mùi: Cô Thân, Quả Thìn; Thân/Dậu/Tuất: Cô Hợi, Quả Mùi.
const CO_THAN_THEO_CHI = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2] as const;
const QUA_TU_THEO_CHI = [10, 10, 1, 1, 1, 4, 4, 4, 7, 7, 7, 10] as const;
// Phá Toái: theo nhóm chi năm sinh âm lịch, chỉ ở Tỵ (5), Dậu (9), Sửu (1).
// Tý/Ngọ/Mão/Dậu -> Tỵ; Dần/Thân/Tỵ/Hợi -> Dậu;
// Thìn/Tuất/Sửu/Mùi -> Sửu.
const PHA_TOAI_THEO_CHI = [5, 1, 9, 5, 1, 9, 5, 1, 9, 5, 1, 9] as const;
const THIEN_KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
const THIEN_VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
const LUU_VAN_XUONG = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];
const LUU_VAN_KHUC = [9, 8, 6, 5, 6, 5, 3, 2, 0, 11];

/** Bang Tu Hoa nam sinh: Nam phai pho bien ban Toan Thu (Nham Khoa Ta Phu). */
export const TU_HOA: ReadonlyArray<readonly [string, string, string, string]> =
  [
    ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"],
    ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"],
    ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"],
    ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"],
    ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"],
    ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"],
    ["Thái Dương", "Vũ Khúc", "Thái Âm", "Thiên Đồng"],
    ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"],
    ["Thiên Lương", "Tử Vi", "Tả Phụ", "Vũ Khúc"],
    ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"],
  ];

function horse(yearBranchIndex: number): number {
  if ([2, 6, 10].includes(yearBranchIndex)) return 8;
  if ([8, 0, 4].includes(yearBranchIndex)) return 2;
  if ([5, 9, 1].includes(yearBranchIndex)) return 11;
  return 5;
}
function daoHoa(yearBranchIndex: number): number {
  if ([2, 6, 10].includes(yearBranchIndex)) return 3;
  if ([8, 0, 4].includes(yearBranchIndex)) return 9;
  if ([5, 9, 1].includes(yearBranchIndex)) return 6;
  return 0;
}
function kiepSat(yearBranchIndex: number): number {
  if ([2, 6, 10].includes(yearBranchIndex)) return 11;
  if ([8, 0, 4].includes(yearBranchIndex)) return 5;
  if ([5, 9, 1].includes(yearBranchIndex)) return 2;
  return 8;
}

function placeTuHoa(
  yearStemIndex: number,
  palaces: Palace[],
  add: (branch: number, name: string, kind: StarKind) => void,
  prefix: string,
  kind: StarKind,
): void {
  const labels = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
  TU_HOA[yearStemIndex].forEach((starName, i) => {
    const palace = palaces.find((p) =>
      [...p.main, ...p.extra].some((s) => s.name === starName),
    );
    if (!palace)
      throw new Error(`Không tìm thấy sao ${starName} để an Tứ Hóa.`);
    add(palace.branchIndex, `${prefix}${labels[i]}`, kind);
  });
}

/**
 * Lưu Song Hao: an từ Lưu Lộc Tồn theo can năm xem và giới tính.
 * Quy ước: Dương nam, Âm nữ thuận; Âm nam, Dương nữ nghịch.
 * Tiểu Hao cách 3 cung, Đại Hao cách 9 cung theo chiều an.
 */
function getAnnualSongHao(viewYear: number, gender: Gender) {
  const stemIndex = yearStem(viewYear);
  const locTon = LOC_TON[stemIndex];
  const forward = (stemIndex % 2 === 0) === (gender === "male");
  const direction = forward ? 1 : -1;

  return {
    tieuHao: mod(locTon + 3 * direction),
    daiHao: mod(locTon + 9 * direction),
  };
}

export function createTuViChart(input: BirthInput): Chart {
  if (!input.name.trim()) throw new Error("Vui lòng nhập họ tên.");
  if (
    !Number.isInteger(input.viewYear) ||
    input.viewYear < 1900 ||
    input.viewYear > 2100
  )
    throw new Error("Năm xem phải nằm trong 1900–2100.");
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(input.time))
    throw new Error("Giờ sinh phải theo định dạng HH:mm.");
  if (input.gender !== "male" && input.gender !== "female")
    throw new Error("Giới tính không hợp lệ.");
  if (input.calendar !== "solar" && input.calendar !== "lunar")
    throw new Error("Loại lịch không hợp lệ.");
  const tz = input.timeZone === 8 ? 8 : 7;
  let solar: SolarDate;
  if (input.calendar === "solar") {
    solar = { day: input.day, month: input.month, year: input.year };
    // Validate before using solarToLunar.
    solarToLunar(solar, tz);
  } else {
    solar = lunarToSolar(
      {
        day: input.day,
        month: input.month,
        year: input.year,
        leap: Boolean(input.lunarLeap),
      },
      tz,
    );
  }
  // Quy uoc gio Ty muon: tu 23:00 tro di tinh ngay am ke tiep.
  const recordedSolar = { ...solar };
  const shiftedLateZi = Number(input.time.slice(0, 2)) === 23;
  if (shiftedLateZi) {
    solar = addDays(solar, 1);
  }
  const lunar = solarToLunar(solar, tz);
  const hourNumber = Number(input.time.slice(0, 2));
  const hourIndex = mod(Math.floor((hourNumber + 1) / 2));
  const effectiveMonth =
    lunar.leap && lunar.day >= 16 ? (lunar.month % 12) + 1 : lunar.month;
  const menh = mod(2 + (effectiveMonth - 1) - hourIndex);
  const than = mod(2 + (effectiveMonth - 1) + hourIndex);
  const stemOfYear = yearStem(lunar.year);
  const branchOfYear = yearBranch(lunar.year);
  const menhStem = palaceStem(stemOfYear, menh);
  const cucElement = napAm(menhStem, menh);
  const cucNumber = CUC_NUMBER[cucElement];
  const forward = (stemOfYear % 2 === 0) === (input.gender === "male"); // Duong nam, am nu
  const direction = forward ? 1 : -1;
  const ageMu = input.viewYear - lunar.year + 1;

  const palaces: Palace[] = BRANCHES.map((branch, branchIndex) => ({
    branchIndex,
    branch,
    stem: STEMS[palaceStem(stemOfYear, branchIndex)],
    house: HOUSES[mod(branchIndex - menh)],
    isThan: branchIndex === than,
    main: [],
    extra: [],
    cycles: [],
    annual: [],
    tuan: false,
    triet: false,
    daiHan: null,
    nguyetVan: 0,
  }));

  const add = (branch: number, name: string, kind: StarKind): void => {
    const palace = palaces[mod(branch)];
    if (kind === "main") {
      const brightness = getMainStarBrightness(name, palace.branchIndex);
      if (!brightness) {
        throw new Error(
          `Missing main-star brightness: ${name} at ${palace.branch}`,
        );
      }
      palace.main.push({ name, kind, brightness });
    } else if (kind === "cycle") palace.cycles.push({ name, kind });
    else if (kind === "annual") palace.annual.push({ name, kind });
    else palace.extra.push({ name, kind });
  };

  const ziWei = calculateTuViPosition(lunar.day, cucNumber);
  placeFourteenStars(ziWei, add);

  // Hai sao co dinh tai dia ban, khong phu thuoc ngay gio sinh.
  // Thin = index 4, Tuat = index 10 (BRANCHES).
  add(4, "Thiên La", "bad");
  add(10, "Địa Võng", "bad");

  // Thien Thuong - Thien Su an theo CUNG CHUC cua la so, khong theo dia chi co dinh.
  // HOUSES: Menh = 0, No Boc = +5, Thien Di = +6, Tat Ach = +7.
  // Hai sao kep hai ben cung Thien Di; khong phu thuoc nam xem van.
  add(mod(menh + 5), "Thiên Thương", "bad"); // Cung Nô Bộc
  add(mod(menh + 7), "Thiên Sứ", "bad"); // Cung Tật Ách

  // Thiên Tài: lấy cung Mệnh làm năm Tý, đếm thuận đến địa chi năm sinh.
  // Thiên Thọ: lấy cung Thân làm năm Tý, đếm thuận tương tự.
  // branchOfYear là index 0..11 (Tý -> Hợi), không phải năm xem hạn.
  add(mod(menh + branchOfYear), "Thiên Tài", "good");
  add(mod(than + branchOfYear), "Thiên Thọ", "good");

  // Đẩu Quân (Nguyệt Tướng): từ Thái Tuế năm sinh khởi tháng Giêng,
  // đếm nghịch đến tháng sinh, tại đó khởi giờ Tý rồi đếm thuận đến giờ sinh.
  // Dùng effectiveMonth để thống nhất cách xử lý tháng nhuận với Mệnh/Thân.
  add(
    mod(branchOfYear - (effectiveMonth - 1) + hourIndex),
    "Đẩu Quân",
    "neutral",
  );

  // Sao theo can nam sinh.
  // Thien Tru co dinh theo can nam sinh, khong theo nam xem han.
  add(THIEN_TRU[stemOfYear], "Thiên Trù", "good");
  // Thien Quan va Thien Phuc thuoc bo Quan Phuc, xep vao nhom phu tinh tot.
  add(THIEN_QUAN[stemOfYear], "Thiên Quan", "good");
  add(THIEN_PHUC[stemOfYear], "Thiên Phúc", "good");
  const locTon = LOC_TON[stemOfYear];
  add(locTon, "Lộc Tồn", "good");
  add(locTon + 1, "Kình Dương", "bad");
  add(locTon - 1, "Đà La", "bad");
  // Quốc Ấn: từ Lộc Tồn đếm thuận đến cung thứ 9
  add(mod(locTon + 8), "Quốc Ấn", "good");
  // Đường Phù: từ Lộc Tồn đếm nghịch đến cung thứ 8 (= thuận 5 cung).
  // An theo thiên can năm sinh âm lịch, không đổi theo năm xem vận.
  add(mod(locTon + 5), "Đường Phù", "good");

  // Vòng Lộc Tồn (Bác Sĩ): Bác Sĩ đồng cung với Lộc Tồn.
  // Dương nam, Âm nữ an thuận; Âm nam, Dương nữ an nghịch.
  // Quan Phủ khác Quan Phù thuộc vòng Thái Tuế.
  const bacSiCycle = [
    "Bác Sĩ",
    "Lực Sĩ",
    "Thanh Long",
    "Tiểu Hao",
    "Tướng Quân",
    "Tấu Thư",
    "Phi Liêm",
    "Hỷ Thần",
    "Bệnh Phù",
    "Đại Hao",
    "Phục Binh",
    "Quan Phủ",
  ] as const;
  bacSiCycle.forEach((name, step) =>
    add(mod(locTon + direction * step), name, "cycle"),
  );

  add(THIEN_KHOI[stemOfYear], "Thiên Khôi", "good");
  add(THIEN_VIET[stemOfYear], "Thiên Việt", "good");

  // Thiên Giải: tháng Giêng khởi tại Thân (index 8), đếm thuận từng cung.
  // Dùng effectiveMonth để thống nhất quy ước tháng nhuận của ứng dụng.
  add(mod(8 + effectiveMonth - 1), "Thiên Giải", "good");

  // Thiên Hình: tháng Giêng khởi tại Dậu (index 9), đếm thuận theo tháng âm.
  // Dùng effectiveMonth để thống nhất quy ước tháng nhuận của ứng dụng.
  add(mod(9 + effectiveMonth - 1), "Thiên Hình", "bad");

  // Thiên Riêu (Thiên Diêu): tháng Giêng khởi tại Sửu (index 1),
  // đếm thuận đến tháng sinh âm lịch. Cách Thiên Hình 4 cung theo chiều thuận.
  // Chỉ bổ sung Thiên Riêu; không tự an thêm Thiên Y.
  add(mod(1 + effectiveMonth - 1), "Thiên Riêu", "bad");
  add(mod(1 + effectiveMonth - 1), "Thiên Y", "bad");

  // Sao theo thang am va gio sinh.
  const taPhu = mod(4 + effectiveMonth - 1);
  const huuBat = mod(10 - (effectiveMonth - 1));
  const xuong = mod(10 - hourIndex);
  const khuc = mod(4 + hourIndex);
  add(taPhu, "Tả Phụ", "good");
  add(huuBat, "Hữu Bật", "good");
  add(xuong, "Văn Xương", "good");
  add(khuc, "Văn Khúc", "good");
  // Bộ Thai Cáo an theo GIỜ SINH: giờ Tý tại Ngọ (Thai Phụ),
  // giờ Tý tại Dần (Phong Cáo), cùng đếm thuận đến giờ sinh.
  // Tương đương: Thai Phụ cách Văn Khúc +2 cung, Phong Cáo -2 cung.
  // BRANCHES: Tý=0, Dần=2, Thìn=4, Ngọ=6, ..., Hợi=11.
  add(mod(khuc + 2), "Thai Phụ", "good");
  add(mod(khuc - 2), "Phong Cáo", "good");
  add(mod(11 - hourIndex), "Địa Không", "bad");
  add(mod(11 + hourIndex), "Địa Kiếp", "bad");

  // Sao theo chi nam sinh.
  add(daoHoa(branchOfYear), "Đào Hoa", "good");
  add(horse(branchOfYear), "Thiên Mã", "neutral");
  // Hoa Cái an theo tam hợp địa chi năm sinh: Thân/Tý/Thìn -> Thìn;
  // Dần/Ngọ/Tuất -> Tuất; Tỵ/Dậu/Sửu -> Sửu; Hợi/Mão/Mùi -> Mùi.
  // Hoa Cái luôn nằm sau Thiên Mã 2 cung theo chiều thuận.
  add(mod(horse(branchOfYear) + 2), "Hoa Cái", "neutral");
  // Cô Thần và Quả Tú an theo nhóm ba địa chi liên tiếp của năm sinh.
  // Đây là sao cố định theo năm sinh, không tạo sao lưu theo năm đang xem.
  add(CO_THAN_THEO_CHI[branchOfYear], "Cô Thần", "bad");
  add(QUA_TU_THEO_CHI[branchOfYear], "Quả Tú", "bad");
  // Phá Toái là phụ tinh hung, an cố định theo địa chi năm sinh âm lịch.
  add(PHA_TOAI_THEO_CHI[branchOfYear], "Phá Toái", "bad");
  add(mod(3 - branchOfYear), "Hồng Loan", "good");
  add(mod(3 - branchOfYear + 6), "Thiên Hỷ", "good");
  add(kiepSat(branchOfYear), "Kiếp Sát", "bad");
  add(mod(4 + branchOfYear), "Long Trì", "good");
  // Giải Thần đồng cung Phượng Các: Tuất khởi Tý, đếm nghịch theo chi năm sinh.
  const phuongCac = mod(10 - branchOfYear);
  add(phuongCac, "Phượng Các", "good");
  add(phuongCac, "Giải Thần", "good");
  add(mod(6 - branchOfYear), "Thiên Khốc", "bad");
  add(mod(6 + branchOfYear), "Thiên Hư", "bad");
  add(mod(9 + branchOfYear), "Thiên Đức", "good");
  add(mod(5 + branchOfYear), "Nguyệt Đức", "good");

  // Hoa / Linh tinh: Tinh khoi theo tam hop tuoi, chieu an theo am duong nam nu.
  const hoaStart = [2, 6, 10].includes(branchOfYear)
    ? 1
    : [8, 0, 4].includes(branchOfYear)
      ? 2
      : [5, 9, 1].includes(branchOfYear)
        ? 3
        : 9;
  const linhStart = [2, 6, 10].includes(branchOfYear) ? 3 : 10;
  add(mod(hoaStart + direction * hourIndex), "Hỏa Tinh", "bad");
  add(mod(linhStart - direction * hourIndex), "Linh Tinh", "bad");

  // Sao theo ngay am, phu thuoc vao 4 sao Tả Hữu Xương Khúc.
  add(mod(taPhu + lunar.day - 1), "Tam Thai", "good");
  add(mod(huuBat - (lunar.day - 1)), "Bát Tọa", "good");
  add(mod(xuong + lunar.day - 2), "Ân Quang", "good");
  add(mod(khuc - (lunar.day - 2)), "Thiên Quý", "good");

  // Vong Thai Tue theo chi nam sinh va vong Trang Sinh theo Cuc.
  const thaiTueCycle = [
    "Thái Tuế",
    "Thiếu Dương",
    "Tang Môn",
    "Thiếu Âm",
    "Quan Phù",
    "Tử Phù",
    "Tuế Phá",
    "Long Đức",
    "Bạch Hổ",
    "Phúc Đức",
    "Điếu Khách",
    "Trực Phù",
  ];
  thaiTueCycle.forEach((name, step) =>
    add(mod(branchOfYear + step), name, "cycle"),
  );
  // Thiên Không: đồng cung Thiếu Dương, ngay sau Thái Tuế theo chiều thuận.
  // Khác hoàn toàn Địa Không (an theo giờ sinh).
  add(mod(branchOfYear + 1), "Thiên Không", "bad");

  const trangSinhCycle = [
    "Tràng Sinh",
    "Mộc Dục",
    "Quan Đới",
    "Lâm Quan",
    "Đế Vượng",
    "Suy",
    "Bệnh",
    "Tử",
    "Mộ",
    "Tuyệt",
    "Thai",
    "Dưỡng",
  ];
  const trangSinhStart =
    cucNumber === 2 || cucNumber === 5
      ? 8
      : cucNumber === 3
        ? 11
        : cucNumber === 4
          ? 5
          : 2;
  trangSinhCycle.forEach((name, step) =>
    add(mod(trangSinhStart + direction * step), name, "cycle"),
  );

  // Tuan theo tuan Giap (10 nam), Triet theo can nam sinh.
  const cycle60 = mod(lunar.year - 1984, 60);
  const tuanPairStart = mod(10 - 2 * Math.floor(cycle60 / 10));
  for (const i of [tuanPairStart, mod(tuanPairStart + 1)])
    palaces[i].tuan = true;
  const trietPairStart = [8, 6, 4, 2, 0][stemOfYear % 5];
  for (const i of [trietPairStart, trietPairStart + 1]) palaces[i].triet = true;

  // Dai han: menh bat dau tu so Cuc, moi cung 10 tuoi.
  for (let i = 0; i < 12; i++) {
    const from = cucNumber + i * 10;
    palaces[mod(menh + direction * i)].daiHan = { from, to: from + 9 };
  }
  const currentDaiHan =
    palaces.find(
      (p) => p.daiHan && ageMu >= p.daiHan.from && ageMu <= p.daiHan.to,
    )?.branchIndex ?? null;
  // Tieu han nam 1 tuoi: DNT Thin; Than-Ty-Thin Tuat; Ty-Dau-Suu Mui; Hoi-Mao-Mui Suu.
  const tieuHanStart = [2, 6, 10].includes(branchOfYear)
    ? 4
    : [8, 0, 4].includes(branchOfYear)
      ? 10
      : [5, 9, 1].includes(branchOfYear)
        ? 7
        : 1;
  const currentTieuHan = mod(
    tieuHanStart + Math.max(ageMu - 1, 0) * (input.gender === "male" ? 1 : -1),
  );

  // Nguyệt vận của năm đang xem (lối khởi từ cung Tiểu vận).
  // Tại Tiểu vận khởi tháng Giêng, đếm NGHỊCH đến tháng sinh âm lịch;
  // từ cung đó khởi giờ Tý, đếm THUẬN đến giờ sinh để được tháng Giêng.
  // Tháng 2–12 tiếp tục đi thuận, mỗi tháng một cung.
  // effectiveMonth giữ nguyên quy ước tháng nhuận của ứng dụng.
  const thangGieng = mod(currentTieuHan - (effectiveMonth - 1) + hourIndex);
  for (let thang = 1; thang <= 12; thang++) {
    palaces[mod(thangGieng + thang - 1)].nguyetVan = thang;
  }

  // Tu hoa theo can nam sinh, dat cung sao goc dang dong.
  placeTuHoa(stemOfYear, palaces, add, "", "hoa");

  // Sao luu theo nam xem (Binh Ngo 2026 khop dung cac vi tri trong anh mau).
  const stemOfViewYear = yearStem(input.viewYear);
  const branchOfViewYear = yearBranch(input.viewYear);
  const locOfViewYear = LOC_TON[stemOfViewYear];
  add(branchOfViewYear, "L. Thái Tuế", "annual");
  add(mod(branchOfViewYear + 2), "L. Tang Môn", "annual");
  add(mod(branchOfViewYear + 8), "L. Bạch Hổ", "annual");
  add(locOfViewYear, "L. Lộc Tồn", "annual");
  add(mod(locOfViewYear + 1), "L. Kình Dương", "annual");
  add(mod(locOfViewYear - 1), "L. Đà La", "annual");

  // Lưu Song Hao: phải gọi hàm và thêm vào palace.annual thông qua add().
  const songHao = getAnnualSongHao(input.viewYear, input.gender);
  add(songHao.tieuHao, "L. Tiểu Hao", "annual");
  add(songHao.daiHao, "L. Đại Hao", "annual");

  add(THIEN_KHOI[stemOfViewYear], "L. Thiên Khôi", "annual");
  add(THIEN_VIET[stemOfViewYear], "L. Thiên Việt", "annual");
  add(LUU_VAN_XUONG[stemOfViewYear], "L. Văn Xương", "annual");
  add(LUU_VAN_KHUC[stemOfViewYear], "L. Văn Khúc", "annual");
  add(horse(branchOfViewYear), "L. Thiên Mã", "annual");
  add(daoHoa(branchOfViewYear), "L. Đào Hoa", "annual");
  add(mod(3 - branchOfViewYear), "L. Hồng Loan", "annual");
  add(kiepSat(branchOfViewYear), "L. Kiếp Sát", "annual");
  add(mod(6 - branchOfViewYear), "L. Thiên Khốc", "annual");
  add(mod(6 + branchOfViewYear), "L. Thiên Hư", "annual");
  placeTuHoa(stemOfViewYear, palaces, add, "L. ", "annual");

  return {
    name: input.name.trim(),
    solar,
    recordedSolar,
    shiftedLateZi,
    lunar,
    birthYear: canChiYear(lunar.year),
    menhChu: MENH_CHU_THEO_NAM_SINH[branchOfViewYear],
    thanChu: THAN_CHU_THEO_NAM_SINH[branchOfViewYear],
    viewYear: canChiYear(input.viewYear),
    gender: input.gender,
    hour: BRANCHES[hourIndex],
    effectiveMonth,
    cuc: {
      element: cucElement,
      number: cucNumber,
      label: CUC_NAME[cucElement],
    },
    menh,
    than,
    reversed: !forward,
    ageMu,
    currentDaiHan,
    currentTieuHan,
    palaces,
  };
}

/** Tu 1 cung, tinh tam hop (cach 4, 8) va xung chieu (cach 6). */
export function relatedPalaces(branch: number): {
  tamHop: number[];
  xung: number;
} {
  return { tamHop: [mod(branch + 4), mod(branch + 8)], xung: mod(branch + 6) };
}
