const API_URL = "https://script.google.com/macros/s/AKfycbxAPC_glbVdAKMjXo6F0o5cwa2-M7dGy54Pr9G9HoiKRBsRAbgiZv-G14a_h1_cBA/exec";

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









