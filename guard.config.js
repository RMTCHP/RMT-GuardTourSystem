const API_URL = "https://script.google.com/macros/s/AKfycbweTLFFSuyCZw79WbrRXaa0BaegsdiSzJ19B9tXzFWTiMvs3O5Z_RhV2RFeNjpSkh8/exec";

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
  submitting: false,
  submitting: false,
  lastSync: "-",
  suppressLoading: false,
  summaryCacheDate: "",
  summaryCache: null
};

const el = {};
let loadingCount = 0;









