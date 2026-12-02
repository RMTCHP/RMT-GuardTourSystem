const API_URL = "https://script.google.com/macros/s/AKfycbyMidc2XXIo80uYU4sFxD1biLARYHp6jd3NFrkc8i2iSVJqRlq-_9kr4213OpxA0J8/exec";

const STORAGE = {
  SESSION: "guardtour.session",
  QUEUE: "guardtour.queue",
  SYNC_META: "guardtour.syncmeta"
};

const state = {
  guard: null,
  shifts: [],
  shiftProgressMap: {},
  shiftProgressMetaMap: {},
  shiftOccurrenceProgressMap: {},
  shiftOccurrenceProgressMap: {},
  activeShift: null,
  activePlan: [],
  currentRound: 1,
  selectedPlanKey: "",
  scannedQr: "",
  gps: null,
  checkinPassed: false,
  checkpointPhoto: "",
  incidentPhoto: "",
  incidentEvidenceItems: [],
  activeIncidentCaptureId: "",
  incidentMode: "NONE",
  checkpointQrMap: {},
  checkpointMetaMap: {},
  doneCheckpointCounter: {},
  doneOccurrences: {},
  doneOccurrences: {},
  scanner: null,
  queue: [],
  pendingAttempts: {},
  syncing: false,
  lastSync: "-",
  suppressLoading: false,
  summaryCacheDate: "",
  summaryCache: null
};

const el = {};
let loadingCount = 0;









