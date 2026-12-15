(() => {
"use strict";
const module1 = (() => {

const COURSE_CODE = 'PHARM 201';
const COURSE = 'พื้นฐานเภสัชบำบัด';
const DEMO_STUDENT = 'S01';
const PRACTICE_SIZE = 5;
const STORAGE_KEY = 'masteryos-demo-v1';

const CLOS = [
  { id:'CLO 1', name:'กลไกการออกฤทธิ์ของยา', color:'teal', art:'mechanism', focus:'เชื่อมสิ่งที่เกิดขึ้นในแบบจำลองกับกลไกการออกฤทธิ์' },
  { id:'CLO 2', name:'การให้เหตุผลทางคลินิก', color:'violet', art:'reasoning', focus:'อ่านข้อมูลในกรณีศึกษาแล้วชั่งน้ำหนักคำอธิบาย' },
  { id:'CLO 3', name:'การตัดสินใจด้านเภสัชบำบัด', color:'peach', art:'decision', focus:'เปรียบเทียบทางเลือกตามเป้าหมายและข้อจำกัด' }
];
const THRESHOLDS = { developing:60, proficient:80 };

const legacyNames = [
  'Alex Morgan','Jamie Chen','Taylor Reed','Casey Patel','Robin Ellis',
  'Jordan Park','Avery Diaz','Sam Quinn','Drew Singh','Riley Brooks'
];
const STUDENTS = [
  'อเล็กซ์','เจมี','เทย์เลอร์','เคซี','โรบิน','จอร์แดน','เอเวอรี','แซม','ดรูว์','ไรลีย์'
].map((name,index) => ({ name,id:'S' + String(index + 1).padStart(2,'0') }));

function studentName(student) {
  const index = STUDENTS.findIndex(item => item.id === student.id);
  return index !== -1 && legacyNames[index] === student.name ? STUDENTS[index].name : student.name;
}

const SIMULATION_NOTICE = 'สถานการณ์สมมติเพื่อการเรียนรู้ ไม่ใช้ประกอบการดูแลผู้ป่วยจริง';
const SIM_AI = 'Predefined simulated AI';

return { COURSE_CODE, COURSE, DEMO_STUDENT, PRACTICE_SIZE, STORAGE_KEY, CLOS, THRESHOLDS, STUDENTS, studentName, SIMULATION_NOTICE, SIM_AI };
})();
const module3 = (() => {
const { CLOS, PRACTICE_SIZE, THRESHOLDS } = module1;


const compareId = (a, b) => a.localeCompare(b, 'en', { numeric: true });
const activeRevision = question => question.revisions.find(item => item.id === question.activeRevisionId);
const pendingRevision = question => question.revisions.find(item => item.id === question.workingRevisionId);
function findRevision(state, ref) {
  return state.questions.find(item => item.id === ref.questionId)?.revisions.find(item => item.id === ref.revisionId);
}
const pendingQuestions = state => state.questions.filter(question => pendingRevision(question)?.status === 'pending');
const currentSession = (state, studentId) => state.sessions.find(item => item.studentId === studentId && !item.completedAt);

function latestAttempts(state, studentIds) {
  const students = new Set(studentIds);
  const revisions = new Map(state.questions.map(question => [question.id, question.activeRevisionId]));
  const latest = new Map();
  for (const attempt of state.attempts) {
    if (!students.has(attempt.studentId) || revisions.get(attempt.questionId) !== attempt.revisionId) continue;
    const key = attempt.studentId + '/' + attempt.questionId;
    if (!latest.has(key) || latest.get(key).order < attempt.order) latest.set(key, attempt);
  }
  return latest;
}

function score(correct, assessed) {
  return { correct, assessed, percent: assessed ? correct / assessed * 100 : null };
}

function mastery(state, studentIds) {
  const students = new Set(studentIds);
  const latest = latestAttempts(state, studentIds);
  const byClo = CLOS.map(clo => {
    const activeIds = new Set(state.questions.filter(question => activeRevision(question)?.clo === clo.id).map(question => question.id));
    const attempts = [...latest.values()].filter(item => activeIds.has(item.questionId));
    return {
      ...clo,
      ...score(attempts.filter(item => item.correct).length, attempts.length),
      available: activeIds.size * students.size,
      gap: attempts.length ? (attempts.length - attempts.filter(item => item.correct).length) / attempts.length * 100 : null
    };
  });
  return {
    ...score(byClo.reduce((sum, clo) => sum + clo.correct, 0), byClo.reduce((sum, clo) => sum + clo.assessed, 0)),
    available: byClo.reduce((sum, clo) => sum + clo.available, 0),
    attempts: state.attempts.filter(item => students.has(item.studentId)).length,
    byClo
  };
}

function recommend(state, studentId) {
  const outcomes = mastery(state, [studentId]).byClo;
  if (outcomes.every(clo => clo.assessed > 0 && clo.correct === clo.assessed)) {
    const next = outcomes.find(clo => clo.assessed < clo.available);
    if (next) return { ...next, forCoverage: true };
  }
  return outcomes.sort((a, b) =>
    (a.percent ?? -1) - (b.percent ?? -1) || compareId(a.id, b.id))[0];
}

function rankedGaps(byClo) {
  return [...byClo].sort((a, b) => (b.gap ?? -1) - (a.gap ?? -1) || compareId(a.id, b.id));
}

function level(percent) {
  if (percent === null) return { name: 'ยังไม่ประเมิน', tone: 'neutral' };
  if (percent < THRESHOLDS.developing) return { name: 'ลองฝึกเพิ่ม', tone: 'rose' };
  if (percent < THRESHOLDS.proficient) return { name: 'กำลังพัฒนา', tone: 'blue' };
  return { name: 'เข้าใจดี', tone: 'teal' };
}

function practiceItems(state, studentId, options = {}) {
  const { mode = 'daily', clo } = options;
  const focus = clo ?? recommend(state, studentId).id;
  const latest = latestAttempts(state, [studentId]);
  const eligible = state.questions.flatMap(question => {
    const revision = activeRevision(question);
    if (!revision || (clo && revision.clo !== clo)) return [];
    const attempt = latest.get(studentId + '/' + question.id);
    if (mode === 'review' && !attempt) return [];
    return [{ questionId: question.id, revisionId: revision.id, revision, attempt }];
  });
  const tie = (a, b) => compareId(a.questionId, b.questionId);
  const promoted = mode === 'daily' && !clo && eligible.filter(item => item.revision.approvalOrder && !item.attempt)
    .sort((a, b) => a.revision.approvalOrder - b.revision.approvalOrder || tie(a, b))[0];
  function rank(item) {
    if (item.attempt?.correct) return 4;
    if (item.revision.clo === focus) return item.attempt ? 0 : 1;
    return item.attempt ? 2 : 3;
  }
  const rest = eligible.filter(item => item !== promoted).sort(mode === 'review'
    ? (a, b) => Number(a.attempt.correct) - Number(b.attempt.correct) || a.attempt.order - b.attempt.order || tie(a, b)
    : (a, b) => rank(a) - rank(b) || (rank(a) === 4 ? a.attempt.order - b.attempt.order : 0) || tie(a, b));
  return (promoted ? [promoted, ...rest] : rest).slice(0, PRACTICE_SIZE).map(({ questionId, revisionId, attempt }) =>
    ({ questionId, revisionId, prior: attempt ? (attempt.correct ? 'correct' : 'incorrect') : 'new' }));
}

function startSession(state, studentId, options = {}, now = new Date().toISOString()) {
  const { mode = 'daily', clo, replaceId, preview } = options;
  const existing = currentSession(state, studentId);
  if (existing && !replaceId) return existing;
  if (replaceId && existing?.id !== replaceId) throw Error('ชุดฝึกปัจจุบันเปลี่ยนแล้ว กรุณาเลือกชุดฝึกอีกครั้ง');
  const items = practiceItems(state, studentId, options);
  if (!items.length) throw Error('ยังไม่มีโจทย์ที่เข้าเงื่อนไขของชุดฝึกนี้');
  if (preview && (items[0].revisionId !== preview.revisionId || !validChoice(preview.choice))) {
    throw Error('ตัวอย่างโจทย์เปลี่ยนแล้ว ดูข้อแรกอีกครั้งก่อนเริ่มฝึก');
  }
  if (existing) {
    existing.completedAt = now;
    existing.endedEarly = true;
    delete existing.selection;
  }
  const session = {
    id: 'P' + (++state.sequence), studentId, mode, clo: clo ?? null,
    focus: clo ?? recommend(state, studentId).id, items, responses: {}, skipped: [],
    index: 0, startedAt: now, completedAt: null,
    ...(preview ? { selection: preview.choice } : {})
  };
  state.sessions.push(session);
  return session;
}

const validChoice = value => Number.isInteger(value) && value >= 0 && value <= 4;
function selectAnswer(session, choice) {
  if (!session || session.completedAt || Object.hasOwn(session.responses, session.index) || !validChoice(choice)) return false;
  session.selection = choice;
  return true;
}

function sessionStats(state, session) {
  const attempts = state.attempts.filter(item => item.sessionId === session.id);
  return { ...score(attempts.filter(item => item.correct).length, attempts.length), skipped: session.skipped?.length ?? 0 };
}

function submitAnswer(state, session, choice, now = new Date().toISOString()) {
  if (session.completedAt || Object.hasOwn(session.responses, session.index)) return null;
  if (!validChoice(choice)) throw Error('เลือกคำตอบหนึ่งข้อก่อนส่ง');
  const ref = session.items[session.index];
  const revision = findRevision(state, ref);
  if (!revision) throw Error('เปิดข้อสอบฉบับนี้ไม่ได้');
  const order = ++state.sequence;
  const attempt = {
    id: 'A' + order, order, sessionId: session.id, studentId: session.studentId,
    ...ref, answer: choice, correct: revision.answer === choice, at: now, dataOrigin: 'DEMO_INTERACTION'
  };
  state.attempts.push(attempt);
  session.responses[session.index] = attempt.id;
  delete session.selection;
  if (session.index === session.items.length - 1) session.completedAt = now;
  return attempt;
}

function moveToNext(session, now) {
  delete session.selection;
  if (session.index === session.items.length - 1) session.completedAt = now;
  else session.index++;
  return true;
}

function advanceSession(session, now = new Date().toISOString()) {
  if (session.completedAt || !Object.hasOwn(session.responses, session.index)) return false;
  return moveToNext(session, now);
}

function skipQuestion(session, now = new Date().toISOString()) {
  if (session.completedAt || Object.hasOwn(session.responses, session.index)) return false;
  (session.skipped ??= []).push(session.index);
  return moveToNext(session, now);
}

function validateQuestion(data) {
  const errors = [];
  if (!data.title?.trim()) errors.push('ใส่ชื่อข้อสอบสั้น ๆ');
  if (!CLOS.some(clo => clo.id === data.clo)) errors.push('เลือกผลลัพธ์การเรียนรู้ (CLO)');
  if (!data.stem?.trim()) errors.push('ใส่โจทย์ให้ครบ');
  if (data.choices?.length !== 5 || data.choices.some(choice => typeof choice !== 'string' || !choice.trim())) errors.push('ใส่ตัวเลือกให้ครบห้าข้อ');
  else if (new Set(data.choices.map(choice => choice.trim().normalize('NFKC').replace(/\s+/g, ' ').toLowerCase())).size !== 5) errors.push('ตัวเลือกทั้งห้าต้องไม่ซ้ำกัน');
  if (!Number.isInteger(data.answer) || data.answer < 0 || data.answer > 4) errors.push('เลือกคำตอบที่ถูกหนึ่งข้อ');
  if (!data.rationale?.trim()) errors.push('อธิบายเหตุผลว่าทำไมตัวเลือกนี้จึงถูก');
  return errors;
}

function saveQuestion(state, data, questionId, submit = false, now = new Date().toISOString()) {
  const errors = validateQuestion(data);
  if (errors.length) throw Error(errors.join(' '));
  let question = state.questions.find(item => item.id === questionId);
  if (questionId && !question) throw Error('ไม่พบข้อสอบนี้');
  if (pendingRevision(question ?? { revisions: [] })?.status === 'pending') throw Error('ส่งข้อสอบที่รอตรวจกลับมาแก้ไขก่อน');
  if (!question) {
    question = { id: 'Q' + String(++state.questionNumber).padStart(2, '0'), activeRevisionId: null, workingRevisionId: null, revisions: [] };
    state.questions.push(question);
  }
  const id = question.workingRevisionId ?? question.id + '.r' + (question.revisions.length + 1);
  const existing = pendingRevision(question);
  const revision = {
    id, title: data.title.trim(), clo: data.clo, stem: data.stem.trim(),
    choices: data.choices.map(choice => choice.trim()), answer: data.answer, rationale: data.rationale.trim(),
    source: existing?.source ?? activeRevision(question)?.source ?? data.source ?? 'Faculty authored',
    dataOrigin: 'DEMO_INTERACTION', status: submit ? 'pending' : 'draft', approvalOrder: 0, updatedAt: now,
    reviewNote: submit ? '' : existing?.reviewNote ?? ''
  };
  if (existing) question.revisions[question.revisions.indexOf(existing)] = revision;
  else question.revisions.push(revision);
  question.workingRevisionId = id;
  return question;
}

function reviewQuestion(state, questionId, decision, note = '', now = new Date().toISOString()) {
  const question = state.questions.find(item => item.id === questionId);
  const revision = question && pendingRevision(question);
  if (revision?.status !== 'pending') throw Error('ข้อสอบฉบับนี้ไม่ได้อยู่ในรายการรอตรวจแล้ว');
  if (decision === 'approve') {
    const errors = validateQuestion(revision);
    if (errors.length) throw Error(errors.join(' '));
    const prior = activeRevision(question);
    if (prior) prior.status = 'superseded';
    question.activeRevisionId = revision.id;
    question.workingRevisionId = null;
    revision.approvalOrder = ++state.sequence;
    revision.status = 'approved';
  } else if (decision === 'return') {
    if (!note.trim()) throw Error('ระบุข้อเสนอแนะสำหรับผู้แก้ไข');
    revision.reviewNote = note.trim();
    revision.status = 'returned';
  } else throw Error('เลือกผลการตรวจข้อสอบ');
  revision.updatedAt = now;
  return revision;
}


return { activeRevision, pendingRevision, findRevision, pendingQuestions, currentSession, mastery, recommend, rankedGaps, level, practiceItems, startSession, selectAnswer, sessionStats, submitAnswer, advanceSession, skipQuestion, validateQuestion, saveQuestion, reviewQuestion };
})();
const module2 = (() => {
const { CLOS } = module1;
const { findRevision, mastery } = module3;



const VERSION = 'latest-active-revision-v1';
const columns = [
  'row_type', 'snapshot_id', 'calculation_version', 'student_id', 'clo', 'question_id', 'revision_id',
  'correct_option', 'status', 'active_revision', 'attempt_id', 'submission_seq', 'answer_option',
  'attempt_correct', 'data_origin', 'total_attempts', 'unique_questions_answered', 'assessed_count',
  'correct_count', 'eligible_count', 'mastery_pct', 'coverage_pct', 'gap_pct', 'assessment_status'
];
const percent = value => value === null ? '' : value.toFixed(1);
const option = index => String.fromCharCode(65 + index);
const csvCell = value => '"' + String(value ?? '').replace(/"/g, '""') + '"';

function exportCsv(state, snapshot = globalThis.crypto?.randomUUID?.() ?? 'demo-' + Date.now() + '-' + Math.random().toString(36).slice(2)) {
  const lines = [columns.map(csvCell).join(',')];
  const add = (row_type, values) => {
    const row = { row_type, snapshot_id: snapshot, calculation_version: VERSION, ...values };
    lines.push(columns.map(key => csvCell(row[key])).join(','));
  };
  const active = new Set(state.questions.map(question => question.activeRevisionId));
  const attempts = state.attempts.map(item => ({ ...item, clo: findRevision(state, item)?.clo }));
  for (const student of state.students) add('LEARNER', { student_id: student.id, data_origin:'SEED' });
  for (const question of state.questions) {
    for (const revision of question.revisions) add('QUESTION_REVISION', {
      clo: revision.clo, question_id: question.id, revision_id: revision.id,
      correct_option: option(revision.answer), status: revision.status.toUpperCase(),
      active_revision: active.has(revision.id), data_origin: revision.dataOrigin ?? 'DEMO_INTERACTION'
    });
  }
  for (const attempt of attempts) add('ATTEMPT', {
    student_id: attempt.studentId, clo: attempt.clo, question_id: attempt.questionId, revision_id: attempt.revisionId,
    active_revision: active.has(attempt.revisionId), attempt_id: attempt.id, submission_seq: attempt.order,
    answer_option: option(attempt.answer), attempt_correct: attempt.correct, data_origin: attempt.dataOrigin ?? 'DEMO_INTERACTION'
  });
  function addSummary(type, ids, student_id) {
    const report = mastery(state, ids);
    const relevant = attempts.filter(item => ids.includes(item.studentId));
    for (const [clo, result] of [['OVERALL', report], ...CLOS.map((item, index) => [item.id, report.byClo[index]])]) {
      const history = clo === 'OVERALL' ? relevant : relevant.filter(item => item.clo === clo);
      add(type, {
        student_id, clo, total_attempts: history.length,
        unique_questions_answered: new Set(history.map(item => item.studentId + '/' + item.questionId)).size,
        correct_count: result.correct, assessed_count: result.assessed, eligible_count: result.available,
        mastery_pct: percent(result.percent), coverage_pct: percent(result.assessed && result.available ? result.assessed / result.available * 100 : null),
        gap_pct: percent(result.assessed ? (result.assessed - result.correct) / result.assessed * 100 : null),
        assessment_status: result.assessed ? 'ASSESSED' : 'NOT_ASSESSED'
      });
    }
  }
  for (const student of state.students) addSummary('STUDENT_SUMMARY',[student.id],student.id);
  addSummary('COHORT_SUMMARY',state.students.map(item => item.id));
  return '\ufeff' + lines.join('\r\n') + '\r\n';
}

return { exportCsv };
})();
const module7 = (() => {

// Fictional compounds, profiles, markers and decision rules.
const reasoning = [
  ['แยกลักษณะอาการเวียนศีรษะ',
    'ผู้ใช้ SIM-A เล่าว่าเวียนศีรษะในช่วงบ่าย แบบฝึกหัดนี้แยกอาการเวียนศีรษะขณะลุกยืนออกจากอาการบ้านหมุนขณะอยู่นิ่ง คำถามใดช่วยแยกอาการสองแบบนี้ได้ดีที่สุด?',
    ['SIM-A ช่วยให้อาการเดิมดีขึ้นไหม?', 'เวียนศีรษะตอนลุกยืน หรือรู้สึกเหมือนสิ่งรอบตัวหมุนตอนที่อยู่นิ่ง?', 'ใช้บริการร้านยานี้มานานแค่ไหน?', 'สะดวกคุยเรื่องยาผ่านข้อความมากกว่าไหม?', 'มารับ SIM-A ตอนกี่โมง?'], 1,
    'คำถามนี้ช่วยแยกอาการที่เกิดขณะเปลี่ยนท่าทางออกจากความรู้สึกว่าสิ่งรอบตัวหมุนขณะอยู่นิ่ง ตามลักษณะอาการสองแบบที่โจทย์กำหนด'],
  ['ตรวจสอบประวัติการใช้ยา',
    'รายการยาระบุว่ายังใช้ SIM-C แต่ผู้รับบริการเล่าว่าเปลี่ยนไปใช้ SIM-D ตั้งแต่สัปดาห์ก่อน กติกาให้บันทึกสิ่งที่ผู้รับบริการรายงานว่าใช้และระบุข้อมูลที่ไม่ตรงกัน เภสัชกรควรบันทึกอย่างไร?',
    ['บันทึกว่าผู้รับบริการรายงานว่าใช้ SIM-D และระบุว่า SIM-C เป็นข้อมูลที่ต้องตรวจสอบ', 'บันทึกว่า SIM-C เป็นยาตัวเดียวที่ใช้อยู่', 'ยืนยันว่าใช้ทั้งสองตัวอยู่', 'บันทึกว่าหยุด SIM-D เพราะไม่มีในรายการยา', 'ยังไม่บันทึกทั้งสองตัวจนกว่ารายการยาจะได้รับการอัปเดต'], 0,
    'ควรบันทึกยาที่ผู้รับบริการรายงานว่าใช้อยู่ และระบุว่ารายการยาเดิมมีข้อมูลไม่ตรงกันเพื่อให้ตรวจสอบต่อ'],
  ['เรียงเวลาเริ่มใช้และเกิดอาการ',
    'โจทย์จำลองถามว่าอาการใหม่เกิดหลังใช้ SIM-E ครั้งแรกหรือไม่ ผู้รับบริการได้รับ SIM-E วันจันทร์ เริ่มใช้วันพุธ และเริ่มมีอาการวันอังคาร ลำดับเวลานี้บอกอะไร?',
    ['อาการเกิดหลังใช้ครั้งแรกหนึ่งวัน', 'การได้รับ SIM-E วันจันทร์ยืนยันว่าเริ่มใช้ยาแล้ว', 'อาการเกิดพร้อมการใช้ครั้งแรก', 'อาการเกิดก่อนใช้ครั้งแรก', 'ลำดับเวลายืนยันว่า SIM-E เป็นสาเหตุของอาการ'], 3,
    'ผู้รับบริการเริ่มใช้ SIM-E วันพุธ แต่อาการเริ่มวันอังคาร จึงเกิดก่อนใช้ครั้งแรกหนึ่งวัน'],
  ['ประเมินอาการที่สงสัยว่าเกิดจากยา',
    'ผู้รับบริการยังใช้ SIM-A เหมือนเดิมและเริ่ม SIM-B สามวันก่อนมาประเมิน อาการเกิดหลังใช้ SIM-B ครั้งแรกหนึ่งวันและตรงกับลักษณะอาการที่ระบุไว้ในแบบจำลอง กติกาให้ใช้ลำดับเวลาเป็นเบาะแส ข้อใดสรุปได้จากข้อมูลนี้?',
    ['ยืนยันได้ว่า SIM-B เป็นสาเหตุ', 'น่าสงสัย SIM-A มากกว่าเพราะใช้มานานกว่า', 'สงสัย SIM-B ได้ แต่ยังยืนยันสาเหตุไม่ได้', 'เมื่ออาการตรงกับที่ระบุไว้ ลำดับเวลาก็ไม่สำคัญ', 'ตัด SIM-B ออกได้เพราะอาการไม่ได้เกิดขึ้นทันที'], 2,
    'ทั้งช่วงเวลาที่เกิดอาการและลักษณะอาการทำให้น่าสงสัย SIM-B แต่ยังต้องพิจารณาคำอธิบายอื่น'],
  ['สังเกตปฏิกิริยาระหว่างยา',
    'แบบจำลองระบุปฏิกิริยาไว้หนึ่งอย่าง คือเมื่อใช้ SIM-F ร่วมกับ SIM-G ตัวชี้วัด H อาจสูงขึ้น ผู้รับบริการรายงานว่าใช้ทั้งสองตัวและพบว่า H สูงขึ้น เภสัชกรควรระบุประเด็นใดไว้ตรวจสอบ?',
    ['ยืนยันว่า SIM-G ตัวเดียวทำให้เกิดปฏิกิริยา', 'ผู้รับบริการไม่ได้ใช้ SIM-F', 'SIM-F เกิดปฏิกิริยากับยาทุกตัวที่ใช้อยู่', 'มีเหตุให้ไม่นำตัวชี้วัด H มาพิจารณา', 'SIM-F กับ SIM-G อาจเกิดปฏิกิริยาระหว่างกัน'], 4,
    'การใช้ SIM-F ร่วมกับ SIM-G และการเพิ่มขึ้นของตัวชี้วัด H สอดคล้องกับกติกาปฏิกิริยาระหว่างยาในแบบจำลอง จึงเป็นประเด็นที่ควรตรวจสอบ แต่ยังไม่ยืนยันสาเหตุ'],
  ['แปลผลตัวชี้วัด J',
    'ในโจทย์นี้ใช้ตัวชี้วัด J ประเมินการตอบสนอง โดยถือว่าถึงเกณฑ์เมื่อ J ลดลงอย่างน้อย 3 คะแนน หาก J ลดจาก 12 เหลือ 10 ควรแปลผลอย่างไร?',
    ['ถึงเกณฑ์เพราะ J ลดลง', 'ยังไม่ถึงเกณฑ์เพราะ J ลดลง 2 คะแนน', 'ถึงเกณฑ์เพราะค่าล่าสุดเท่ากับ 10', 'การตอบสนองแย่ลงเพราะค่าการเปลี่ยนแปลงของ J เป็นลบ', 'ยังประเมินไม่ได้เพราะยังไม่มีการวัดครั้งที่สาม'], 1,
    'J ลดลง 2 คะแนน แต่เกณฑ์สมมติกำหนดว่าต้องลดอย่างน้อย 3 คะแนน'],
  ['ประเมินผลหลังใช้ยา',
    'หลังใช้ SIM-H เป้าหมายในแบบจำลองคือให้อาการดีขึ้นและทำกิจวัตรได้ดีขึ้นด้วย ผลประเมินพบว่าอาการดีขึ้น แต่ความสามารถในการทำกิจวัตรเท่าเดิม ควรประเมินผลอย่างไร?',
    ['ดีขึ้นบางส่วน แต่ยังไม่ถึงเป้าหมายรวม', 'ถึงเป้าหมายแล้วเพราะดีขึ้นหนึ่งด้าน', 'ถึงเป้าหมายแล้วเพราะทำกิจวัตรได้ไม่แย่ลง', 'ทั้งสองด้านไม่ดีขึ้น', 'ผลประเมินอาการใช้ไม่ได้เพราะการทำกิจวัตรไม่เปลี่ยน'], 0,
    'อาการดีขึ้นหนึ่งด้าน แต่เป้าหมายกำหนดให้ทั้งอาการและการทำกิจวัตรดีขึ้น'],
  ['อุปสรรคต่อการใช้ยา',
    'ผู้รับบริการเข้าใจเหตุผลที่ใช้ SIM-J และอยากใช้ต่อ แต่ทำงานสลับกะ เมื่อแจ้งเตือนตามเวลาที่ตั้งไว้กลับหยิบโทรศัพท์ไม่ได้ ปัญหาในกรณีนี้คืออะไร?',
    ['กังวลว่าใช้ SIM-J ไปเพื่ออะไร', 'อยากหยุดใช้ยา', 'เวลาแจ้งเตือนไม่เข้ากับกิจวัตร', 'แยกภาชนะใส่ยาสองใบได้ยาก', 'ไม่สามารถหายามาใช้ได้'], 2,
    'อุปสรรคอยู่ที่ไม่สามารถดูการแจ้งเตือนได้ตามเวลาที่ตั้งไว้ เพราะตารางทำงานเปลี่ยนตามกะ'],
  ['ทบทวนการเปลี่ยนยา',
    'ในกรณีสมมติ SIM-K และ SIM-L มีบทบาทเหมือนกัน แผนระบุให้ใช้ SIM-L แทน SIM-K แต่ผู้รับบริการแจ้งว่ายังใช้ทั้งสองตัวหลังเปลี่ยนยา ควรทบทวนประเด็นใดก่อน?',
    ['เป้าหมายยังไม่ได้รับการรักษาเพราะมีชื่อยาทั้งสองตัวในรายการ', 'สงสัยอาการไม่พึงประสงค์แม้ไม่มีรายงานอาการ', 'ขาดค่าตั้งต้นของตัวชี้วัดที่ไม่เกี่ยวข้อง', 'อาจใช้ยาซ้ำซ้อนหลังมีแผนเปลี่ยนยา', 'เป็นการตั้งใจใช้ยาร่วมกันเพราะมีชื่อทั้งสองตัวในประวัติ'], 3,
    'แผนระบุให้ใช้ยาตัวใหม่แทนตัวเดิม การใช้ทั้งสองตัวจึงอาจเกิดจากการใช้ตัวเดิมต่อโดยไม่ตั้งใจ'],
  ['เลือกข้อมูลที่ยังขาด',
    'ตัวเลือกหนึ่งในแบบจำลองจะถูกตัดออกเฉพาะเมื่อผลตัวชี้วัด R เป็นบวก ยืนยันแล้วว่าตัวเลือกนี้ตรงเป้าหมายและตรวจประวัติการใช้ยาแล้ว เก็บตัวอย่างเพื่อตรวจ R แล้วแต่ผลยังไม่ออก ต้องทราบข้อมูลใดก่อนตัดสินใจเลือก?',
    ['เป้าหมายการรักษาที่ได้รับการยืนยันแล้ว', 'รายการยาที่ใช้อยู่ซึ่งตรวจสอบแล้ว', 'วันที่เก็บตัวอย่างเพื่อตรวจ R', 'ผลของตัวชี้วัดที่อยู่นอกเกณฑ์การเลือก', 'ผลตรวจ R ที่ยืนยันแล้ว'], 4,
    'ผล R เป็นเงื่อนไขที่ยังไม่ทราบและอาจทำให้ต้องตัดตัวเลือกนี้ออก'],
];

const decisions = [
  ['เลือกให้ตรงเป้าหมาย M',
    'เป้าหมายคือ M ผลตัวชี้วัด K เป็นบวกและผู้รับบริการใช้ SIM-D อยู่ ให้เลือกตัวที่ตรงเป้าหมายและไม่ติดข้อจำกัด SIM-T1 ตรงกับ M แต่ห้ามใช้เมื่อ K เป็นบวก SIM-T2 ตรงกับ M และไม่มีข้อจำกัด SIM-T3 ตรงกับ M แต่ห้ามใช้ร่วมกับ SIM-D ส่วน SIM-T4 ตรงกับ N และ SIM-T5 ตรงกับ P',
    ['SIM-T1', 'SIM-T3', 'SIM-T4', 'SIM-T5', 'SIM-T2'], 4,
    'SIM-T2 ตรงกับเป้าหมาย M และใช้ได้ตามเงื่อนไขทั้งเรื่องผล K และการใช้ SIM-D'],
  ['ตัดสินใจเมื่อมีข้อห้าม',
    'SIM-U เป็นตัวเลือกเดียวในรายการ แม้ตรงเป้าหมาย แต่ห้ามใช้เมื่อผลตัวชี้วัด L เป็นบวก ผล L ของกรณีนี้เป็นบวก กติกาอนุญาตให้ชะลอการเลือกและส่งต่อเพื่อประเมินใหม่เมื่อไม่มีตัวเลือกที่ผ่านเกณฑ์ ควรทำอะไรต่อ?',
    ['เลือก SIM-U เพราะตรงเป้าหมาย', 'เลือก SIM-U แล้วค่อยตรวจ L ซ้ำ', 'ชะลอการเลือกและขอให้ประเมินใหม่', 'ถือว่า L เป็นลบไปก่อนโดยยังไม่มีผลตรวจใหม่', 'เปลี่ยนไปใช้ตัวเลือกนอกแบบฝึกหัด'], 2,
    'ต้องตรวจข้อห้ามก่อนเลือก เมื่อไม่มีตัวเลือกที่ใช้ได้ กติกาให้ส่งต่อเพื่อประเมินใหม่'],
  ['เลือกตามความต้องการ',
    'ตัวเลือกสมมติสองตัวผ่านเกณฑ์ทั้งคู่ SIM-V ต้องติดตามแบบพบหน้า ส่วน SIM-W ติดตามทางไกลได้ กติกาให้คำนึงถึงความต้องการของผู้รับบริการเมื่อทั้งสองตัวเลือกใช้ได้ ผู้รับบริการต้องการติดตามทางไกล ควรเสนอตัวเลือกใด?',
    ['SIM-V เพราะมีการมาพบเพิ่ม', 'SIM-W พร้อมติดตามทางไกล', 'เลือกตัวใดก็ได้โดยไม่คุยเรื่องการติดตาม', 'เสนอให้ใช้ทั้งสองตัวพร้อมกัน', 'ไม่เสนอทั้งสองตัวเพราะผู้รับบริการระบุความต้องการไว้'], 1,
    'ทั้งสองตัวเลือกผ่านเกณฑ์ แต่ SIM-W ตรงกับความต้องการที่จะติดตามทางไกล'],
  ['ตรวจความเข้ากันได้ของยา',
    'SIM-X และ SIM-Y ตรงเป้าหมายทั้งคู่ SIM-X ใช้ร่วมกับ SIM-D ไม่ได้ แต่ SIM-Y ใช้ร่วมได้ โจทย์กำหนดให้ใช้ SIM-D ต่อ ควรเลือกแบบใด?',
    ['เลือก SIM-X และใช้ SIM-D ต่อ', 'เลือกทั้ง SIM-X และ SIM-Y', 'หยุด SIM-D เพื่อให้ใช้ SIM-X ได้', 'เลือก SIM-Y และใช้ SIM-D ต่อ', 'รอให้เกิดปฏิกิริยาระหว่างยาก่อนค่อยเลือก'], 3,
    'ในกติกาข้อนี้ SIM-X ใช้ร่วมกับ SIM-D ไม่ได้ ส่วน SIM-Y ตรงเป้าหมายและผ่านเงื่อนไข จึงเลือก SIM-Y โดยใช้ SIM-D ต่อได้'],
  ['ชั่งน้ำหนักเวลาและการติดตาม',
    'ทุกตัวเลือกตรงกับเป้าหมายสมมติ โดยการประเมินต้องเกิดขึ้นภายใน 3 หน่วยเวลา จากตัวเลือกที่ผ่านเงื่อนไขนี้ ให้เลือกตัวที่ต้องติดตามผลน้อยครั้งที่สุด แต่ละคู่แสดงจำนวนครั้งที่ติดตาม / เวลาถึงการประเมิน ควรเลือกข้อใด?',
    ['3 / 2', '2 / 3', '4 / 1', '2 / 4', '1 / 5'], 1,
    'ข้อ D และ E ใช้เวลาเกิน 3 หน่วย เมื่อเทียบข้อ A, B และ C ที่ผ่านเกณฑ์ ข้อ B ต้องติดตามน้อยครั้งที่สุด'],
  ['ปรับแผนตามผลใหม่',
    'ผู้รับบริการใช้ SIM-P อยู่ กติกาจำลองกำหนดว่าเมื่อผลตัวชี้วัด V เป็นบวก ให้เปลี่ยนจาก SIM-P ไปใช้ SIM-Q ซึ่งผ่านเกณฑ์ความเข้ากันได้ ผลตรวจที่ยืนยันแล้วเป็นบวก ควรปรับแผนอย่างไร?',
    ['เปลี่ยนจาก SIM-P เป็น SIM-Q', 'ใช้ SIM-P ตัวเดียวต่อ', 'เพิ่ม SIM-Q และใช้ SIM-P ต่อ', 'เปลี่ยนไปใช้ SIM-R ที่ไม่อยู่ในรายการ', 'ยังไม่ใช้ผลตรวจนี้ตัดสินใจจนกว่าอาการจะเปลี่ยน'], 0,
    'ผลบวกที่ได้รับการยืนยันตรงเงื่อนไขให้เปลี่ยนจาก SIM-P ไปเป็น SIM-Q ตามกติกา'],
  ['วางแผนติดตามตัวชี้วัด',
    'แบบจำลองระบุว่าหากมีการเปลี่ยนแปลงที่น่ากังวล ตัวชี้วัด Z จะเปลี่ยนก่อนมีอาการ แผนต้องบันทึกค่าตั้งต้นของ Z และตรวจ Z อีกครั้งในการติดตามรอบถัดไป แผนใดทำได้ครบทั้งสองข้อ?',
    ['บันทึกเฉพาะอาการในการติดตามรอบถัดไป', 'บันทึก Z เฉพาะเมื่อเกิดอาการ', 'บันทึก Z เฉพาะค่าตั้งต้น', 'บันทึกตัวชี้วัดอื่นทั้งสองครั้ง', 'บันทึก Z ตอนนี้และในการติดตามรอบถัดไป'], 4,
    'กติกากำหนดให้วัด Z สองครั้ง คือค่าตั้งต้นและการติดตามรอบถัดไป'],
  ['เลือกตามสิ่งที่สำคัญกว่า',
    'SIM-R และ SIM-S ตรงเป้าหมายสมมติทั้งคู่ SIM-R ติดตามผลง่ายกว่าแต่ไม่มีคู่มือให้อ่าน ส่วน SIM-S มีคู่มือให้อ่านแต่ต้องติดตามผลมากกว่า ผู้รับบริการให้ความสำคัญกับคู่มือมากกว่าความสะดวก ควรเสนอแผนใด?',
    ['เสนอ SIM-S และอธิบายว่าต้องติดตามผลอย่างไร', 'เสนอ SIM-R โดยดูเฉพาะความสะดวกในการติดตาม', 'เสนอ SIM-R โดยไม่อธิบายข้อแลกเปลี่ยน', 'เสนอให้ใช้ทั้งสองตัวเพื่อให้ได้ประโยชน์ทั้งสองด้าน', 'ชะลอการเลือกเพียงเพราะผู้รับบริการให้ความสำคัญต่างจากเรา'], 0,
    'SIM-S ตรงเป้าหมายและตอบสิ่งที่ผู้รับบริการให้ความสำคัญมากกว่า การอธิบายขั้นตอนติดตามทำให้เข้าใจว่าต้องแลกกับอะไร'],
  ['ตรวจสอบความเข้าใจด้วยวิธี Teach-back',
    'ในการติดตามครั้งถัดไปของแบบจำลอง ผู้รับบริการต้องนำบัตรบันทึกการฝึกจำลองและรายการยาฉบับล่าสุดมาด้วย คำถามใดช่วยเช็กได้ดีที่สุดว่าผู้รับบริการรู้ว่าต้องนำอะไรมาบ้าง?',
    ['เข้าใจคำแนะนำไหม?', 'จำชื่อเภสัชกรได้ไหม?', 'ปกติจำวันนัดได้ไหม?', 'ครั้งหน้าจะนำอะไรติดตัวมาบ้าง?', 'อยากให้พูดคำแนะนำซ้ำดังขึ้นไหม?'], 3,
    'คำถามปลายเปิดช่วยให้ผู้รับบริการอธิบายสิ่งที่ต้องเตรียมมาด้วยคำพูดของตนเอง จึงช่วยตรวจสอบความเข้าใจได้'],
  ['ประเมินใหม่เมื่อยังไม่ถึงเป้า',
    'เมื่อติดตามผลพบว่า SIM-N ยังไม่ถึงเป้าหมายการตอบสนองในแบบจำลอง กติกาให้ตรวจสอบการใช้จริงและวัดผลซ้ำก่อนเปลี่ยนแผน ควรทำอะไรต่อ?',
    ['เปลี่ยนไปใช้ตัวเลือกอื่นในรายการทันที', 'ใช้แผนเดิมต่อไปโดยไม่ตรวจผลอีก', 'ยืนยันการใช้จริงและวัดผลซ้ำ', 'สรุปว่าตอบสนองแล้วจากระยะเวลาที่ใช้', 'วัดผลซ้ำโดยไม่ตรวจสอบการใช้จริง'], 2,
    'ต้องตรวจทั้งการใช้จริงและผลที่วัดซ้ำก่อนเปลี่ยนแผน เพื่อช่วยตีความว่าทำไมจึงยังไม่ถึงเป้า'],
];

const clinicalDrafts = [
  ['ประเมินอาการใหม่',
    'ผู้รับบริการเริ่มใช้ SIM-A และ SIM-B พร้อมกันในวันจันทร์ วันอังคารเกิดอาการที่ตรงกับลักษณะอาการในแบบจำลองของทั้งสองตัว จากข้อมูลที่มี ยังระบุไม่ได้ว่ายาตัวใดน่าสงสัยกว่ากัน เภสัชกรควรบันทึกข้อสรุปใด?',
    ['ทั้งสองตัวอาจเป็นสาเหตุ ควรหาข้อมูลเพิ่มเพื่อแยกว่าเกี่ยวข้องกับตัวใด', 'สรุปว่าเกิดจาก SIM-A เพราะลักษณะอาการตรงกัน', 'สรุปว่าเกิดจาก SIM-B เพราะอาการเกิดหลังใช้ครั้งแรก', 'บันทึกว่ายืนยันแล้วว่าทั้งสองตัวเกิดปฏิกิริยาระหว่างกัน', 'ตัดทั้ง SIM-A และ SIM-B ออกจากรายการสาเหตุที่สงสัย จนกว่าจะระบุได้ว่าตัวใดเกี่ยวข้อง'], 0,
    'ทั้งสองตัวเริ่มวันเดียวกันและมีลักษณะอาการตรงกัน ข้อมูลนี้จึงยังแยกสาเหตุไม่ได้ ควรหาข้อมูลเพิ่ม เช่น ประวัติการใช้ก่อนหน้านี้หรือสาเหตุอื่นที่เป็นไปได้', 'CLO 2']
];

const decisionDraft = ['เลือกตัวที่ใช้ร่วมกันได้',
  'เลือกสารเพียงตัวเดียวที่ครอบคลุมทั้ง M และ N และใช้ร่วมกับ SIM-D ที่ใช้อยู่ได้ ห้ามรวมหลายตัวเลือก SIM-J ครอบคลุมเฉพาะ M ส่วน SIM-K ครอบคลุมทั้งสองและใช้ร่วมได้ SIM-L ครอบคลุมทั้งสองแต่ใช้ร่วมไม่ได้ SIM-M ครอบคลุมเฉพาะ N และ SIM-N ไม่ครอบคลุมเป้าหมายใดเลย',
  ['SIM-J', 'SIM-K', 'SIM-L', 'SIM-M', 'SIM-N'], 1,
  'SIM-K เป็นตัวเลือกเดียวที่ครอบคลุมทั้ง M และ N ด้วยตัวเดียวและใช้ร่วมกับ SIM-D ได้', 'CLO 3'];

const simulatedClinical = [
  ['ตรวจข้อมูลการใช้ยาที่ขัดกัน',
    'ผู้รับบริการแจ้งว่าหยุด SIM-G แล้ว แต่ผู้ดูแลบอกว่าอาจยังใช้อยู่ กติกาจำลองกำหนดให้เก็บข้อมูลที่ขัดกันไว้และตรวจสอบการใช้จริง เภสัชกรควรบันทึกอย่างไร?',
    ['ยืนยันว่าหยุด SIM-G แล้วตามที่ผู้รับบริการแจ้ง', 'ยืนยันว่ายังใช้ SIM-G ตามที่ผู้ดูแลแจ้ง', 'เก็บคำบอกเล่าของผู้ดูแลและลบของผู้รับบริการ', 'บันทึกข้อมูลจากทั้งสองฝ่ายและระบุให้ตรวจสอบว่ายังใช้อยู่หรือไม่', 'ยังไม่บันทึก SIM-G จนกว่าทั้งสองฝ่ายจะให้ข้อมูลตรงกัน'], 3,
    'ข้อมูลจากทั้งสองฝ่ายเกี่ยวข้องกับการประเมิน และยังสรุปไม่ได้ว่าใช้อยู่หรือไม่ จึงต้องบันทึกทั้งสองฝ่ายและตรวจสอบต่อ', 'CLO 2'],
  ['ทบทวนทางเลือกหลังวัดผลซ้ำ',
    'ตรวจสอบแล้วว่าผู้รับบริการทำตามแผนสมมติของ SIM-N จริง ผลวัดซ้ำยังไม่ถึงเป้าหมาย กติกาให้พิจารณาทางเลือกที่ผ่านเกณฑ์ได้เมื่อทำทั้งสองอย่างนี้ครบ ควรทำอะไรต่อ?',
    ['ใช้แผนเดิมต่อเพราะยืนยันการใช้จริงแล้ว', 'สรุปว่าถึงเป้าหมายแล้วเพราะวัดผลซ้ำ', 'พิจารณาทางเลือกที่ผ่านเกณฑ์ของกรณีนี้', 'เลือกทางเลือกใดก็ได้โดยไม่ตรวจเกณฑ์', 'รอให้แผนเดิมถึงเป้าหมายก่อนค่อยพิจารณาทางเลือก'], 2,
    'ยืนยันการใช้จริงและวัดซ้ำแล้วว่ายังไม่ถึงเป้าหมาย จึงครบเงื่อนไขให้พิจารณาทางเลือกที่ผ่านเกณฑ์', 'CLO 3']
];

return { reasoning, decisions, clinicalDrafts, decisionDraft, simulatedClinical };
})();
const module6 = (() => {
const { reasoning, decisions, clinicalDrafts, decisionDraft, simulatedClinical } = module7;


// Fictional teaching cases. The order of the options and answer indices match V1.
const mechanisms = [
  ['การจับตัวรับ',
    'ในแบบจำลองเซลล์ ช่วงเริ่มต้น Luma จับตัวรับ R ครบทุกตำแหน่งโดยไม่กระตุ้นตัวรับ เมื่อเพิ่มสารกระตุ้นตัวรับ การตอบสนองกลับเข้าใกล้ค่าสูงสุดเดิม กลไกใดอธิบายผลนี้ได้ดีที่สุด?',
    ['Luma ทำลายตัวรับ R', 'Luma กระตุ้นเส้นทางส่งสัญญาณอีกเส้นทางหนึ่ง', 'Luma ทำให้ตัวรับหายจากเซลล์อย่างถาวร', 'Luma แข่งขันกับสารกระตุ้นเพื่อจับตัวรับ R', 'Luma ทำให้การส่งสัญญาณไม่ขึ้นกับสารกระตุ้นอีกต่อไป'], 3,
    'Luma จับตัวรับโดยไม่กระตุ้น และเมื่อเพิ่มสารกระตุ้นแล้วการตอบสนองกลับมาได้ จึงสนับสนุนการแย่งจับตัวรับแบบผันกลับได้'],
  ['ผลสูงสุดของสาร',
    'การทดสอบนี้วัดสัญญาณได้ตั้งแต่ 0 ถึง 100 เมื่อทดสอบสารแต่ละชนิดจนจับตัวรับครบทุกตำแหน่ง Rivo ให้สัญญาณ 100 ส่วน Pavo ให้ 55 สรุปอะไรได้จากผลนี้?',
    ['Pavo จับตัวรับไม่ได้', 'Pavo ให้ผลสูงสุดต่ำกว่า Rivo ในการทดสอบนี้', 'Rivo ต้องจับตัวรับช้ากว่า Pavo', 'Pavo ให้ผลสูงสุดมากกว่า Rivo ในทุกเนื้อเยื่อ', 'ทั้งสองสารให้ผลสูงสุดเท่ากัน'], 1,
    'แม้จับตัวรับครบเหมือนกัน Pavo ให้สัญญาณสูงสุดต่ำกว่า ผลนี้บอกความต่างของผลสูงสุดในการทดสอบ แต่ยังบอกความเร็วในการจับตัวรับไม่ได้'],
  ['การปิดกั้นตัวขนส่ง',
    'ในเซลล์สมมติ ตัวขนส่ง T พาสารติดตาม M จากของเหลวนอกเซลล์เข้าสู่เซลล์ สาร Oro ยับยั้งเฉพาะ T โดยที่การสร้าง M และการเคลื่อนที่ผ่านช่องทางอื่นยังเท่าเดิม ผลทันทีคืออะไร?',
    ['อัตราการนำสาร M เข้าสู่เซลล์ลดลง', 'M เข้าสู่เซลล์เร็วขึ้น', 'T เปลี่ยนทิศทางการขนส่งทันที', 'M สลายนอกเซลล์เร็วขึ้น', 'เซลล์สร้าง M มากขึ้น'], 0,
    'เมื่อยับยั้งตัวขนส่งที่พา M เข้าเซลล์ ปริมาณ M ที่เคลื่อนเข้าเซลล์ลดลง ส่วนกระบวนการอื่นคงเดิมตามโจทย์'],
  ['การยับยั้งเอนไซม์',
    'เอนไซม์ E เปลี่ยนสารตั้งต้น P เป็นผลิตภัณฑ์ Q หลังเติมสารสมมติ Zeta พบว่า P เพิ่มขึ้นและ Q ลดลง โดยการป้อน P และการกำจัด Q ไม่เปลี่ยนแปลง การเปลี่ยนแปลงใดอธิบายผลทั้งสองอย่างได้?',
    ['เปลี่ยน P เป็น Q เร็วขึ้น', 'ป้อน P น้อยลง', 'กำจัด Q ช้าลง', 'ป้อนทั้ง P และ Q มากขึ้น', 'เปลี่ยน P เป็น Q ช้าลง'], 4,
    'เมื่อเปลี่ยน P เป็น Q ช้าลง จะเหลือ P มากขึ้นและสร้าง Q ได้น้อยลง'],
  ['การข้ามจุดยับยั้ง',
    'เส้นทางในแบบจำลองคือ ตัวตรวจจับ S → ตัวถ่ายทอดสัญญาณ R → ไฟแสดงสัญญาณ สาร Vela ยับยั้ง S ส่วนสวิตช์อีกตัวกระตุ้น R ได้โดยตรง ผลใดสนับสนุนมากที่สุดว่าจุดที่ถูกยับยั้งอยู่ก่อน R?',
    ['ทั้งการกระตุ้น S และการกดสวิตช์ R ทำให้ไฟติดอีกครั้งไม่ได้', 'กระตุ้น S แล้วไฟกลับมาติด แต่กดสวิตช์ R แล้วไฟไม่ติด', 'กระตุ้น S แล้วไฟไม่ติด แต่กดสวิตช์ R แล้วไฟกลับมาติด', 'ระหว่างที่มี Vela ทั้งการกระตุ้น S และการกดสวิตช์ R ทำให้ไฟติด', 'กระตุ้นไฟโดยตรงแล้วไฟกลับมาติด แต่กดสวิตช์ R แล้วไฟไม่ติด'], 2,
    'การกดสวิตช์ R ข้าม S ที่ถูกยับยั้งได้ เมื่อไฟกลับมาติดจึงแสดงว่าการส่งสัญญาณตั้งแต่ R เป็นต้นไปยังทำงานได้'],
  ['ผลหลังล้างสารออก',
    'สาร Miro กดการตอบสนองของตัวรับในแบบจำลอง หลังล้าง Miro ออก การตอบสนองกลับสู่ระดับเดิม ระหว่างการทดลองไม่มีการสร้างตัวรับใหม่ ผลนี้สนับสนุนข้อใด?',
    ['ตัวรับทั้งหมดถูกกำจัดอย่างถาวร', 'ผลกดการตอบสนองในแบบจำลองนี้ผันกลับได้', 'ตัวรับถูกทำลายแบบไม่ผันกลับ', 'การเปลี่ยนแปลงนี้ต้องอาศัยการสร้างตัวรับใหม่', 'ตัวรับตอบสนองเพิ่มขึ้นระหว่างที่มี Miro'], 1,
    'การตอบสนองกลับมาได้หลังล้างสารออกโดยไม่มีตัวรับใหม่มาทดแทน จึงสนับสนุนว่าผลกดนั้นผันกลับได้'],
  ['การขนส่งผ่านเยื่อหุ้มเซลล์',
    'ในแบบจำลอง ปั๊ม X พาสารติดตามจากบริเวณที่มีความเข้มข้นต่ำไปยังบริเวณที่มีความเข้มข้นสูง เมื่อหยุดจ่ายพลังงาน การเคลื่อนที่ก็หยุด กระบวนการใดสอดคล้องกับผลนี้ที่สุด?',
    ['การเคลื่อนที่ตามความต่างของความเข้มข้นแบบไม่ใช้พลังงาน', 'การแพร่แบบธรรมดาผ่านเยื่อหุ้มเซลล์', 'การเคลื่อนที่ที่ไม่มีการเคลื่อนสุทธิ', 'การขนส่งแบบใช้พลังงาน (Active transport)', 'การเข้าสู่สมดุลโดยไม่ใช้พลังงาน'], 3,
    'การขนส่งแบบใช้พลังงานในโจทย์นี้อาศัยพลังงานเพื่อขนสารจากบริเวณความเข้มข้นต่ำไปยังบริเวณความเข้มข้นสูง เมื่อไม่มีพลังงานการขนส่งจึงหยุด'],
  ['การตอบสนองเฉพาะเซลล์',
    'เซลล์เพาะเลี้ยง A และ B เหมือนกันทุกอย่าง ยกเว้นสาย A มีตัวรับ K ส่วนสาย B ไม่มี ทั้งสองสายมีตัวรายงานสัญญาณเหมือนกัน สารสมมติ Neso ทำให้เกิดสัญญาณเฉพาะในสาย A ผลนี้สนับสนุนข้อใดมากที่สุด?',
    ['เซลล์สาย B ไม่มีตัวรายงานสัญญาณ', 'Neso กระตุ้นเซลล์ทั้งสองสายได้เท่ากัน', 'การกระตุ้นในแบบจำลองนี้ขึ้นกับการมีตัวรับ K', 'เซลล์สาย A ต้องรับ Neso เข้าเซลล์น้อยกว่า', 'Neso ยับยั้งตัวรับ K ในเซลล์ทั้งสองสาย'], 2,
    'ทั้งสองสายมีตัวรายงานเหมือนกันและต่างกันที่ตัวรับ K การเกิดสัญญาณเฉพาะในสายที่มี K จึงสนับสนุนว่าการตอบสนองในแบบจำลองนี้ขึ้นกับตัวรับ K'],
  ['ระยะเวลาการส่งสัญญาณ',
    'ในการทดสอบจำลอง สัญญาณป้อนกลับ F เพิ่มขึ้นไม่นานหลังสัญญาณขึ้นถึงจุดสูงสุดครั้งแรก F ยับยั้งตัวถ่ายทอดสัญญาณตัวเดียวกับที่ทำให้เกิดจุดสูงสุดนั้น หากยับยั้งเฉพาะ F ผลใดน่าจะเกิดขึ้น?',
    ['สิ่งกระตุ้นเริ่มต้นอ่อนลง', 'ตัวรายงานสัญญาณถูกกำจัดทันที', 'การตอบสนองหลังจุดสูงสุดสั้นลง', 'ตัวถ่ายทอดสัญญาณไม่ตอบสนองเลย', 'การตอบสนองหลังจุดสูงสุดนานขึ้น'], 4,
    'F เป็นสัญญาณที่เข้ามาชะลอการตอบสนองภายหลัง เมื่อยับยั้ง F การตอบสนองหลังจุดสูงสุดจึงนานขึ้น'],
  ['แปลผลการทดสอบตัวรับ',
    'สาร Tavi จับตัวรับสมมติได้ แต่ตัวรายงานปลายทางไม่แสดงสัญญาณ เมื่อใช้สารควบคุมในเซลล์ชุดเดียวกัน สารควบคุมจับตัวรับเดียวกันและทำให้เกิดสัญญาณ ผลนี้สนับสนุนข้อใดโดยตรง?',
    ['การจับตัวรับเพียงอย่างเดียวยังบอกไม่ได้ว่าตัวรับถูกกระตุ้น', 'ตัวรายงานสัญญาณเสีย', 'Tavi เข้าไปในสารผสมที่ใช้ทดสอบไม่ได้', 'ทุกครั้งที่สารจับตัวรับ ตัวรายงานจะส่งสัญญาณ', 'Tavi ทำลายตัวรับก่อนที่จะจับได้'], 0,
    'Tavi จับตัวรับได้โดยไม่ทำให้ตัวรายงานแสดงสัญญาณ จึงต้องแยกการจับตัวรับออกจากการส่งสัญญาณ']
];

const reviewDrafts = [
  ...clinicalDrafts,
  ['การพึ่งตัวถ่ายทอดสัญญาณ',
    'ในแบบจำลอง ตัวรับส่งสัญญาณผ่านตัวถ่ายทอด X ไปยังตัวรายงาน เมื่อปิดการทำงานของ X การกระตุ้นตัวรับไม่ทำให้เกิดสัญญาณ แต่ตัวรายงานยังส่งสัญญาณได้เมื่อถูกกระตุ้นโดยตรง สรุปข้อใดได้จากผลนี้?',
    ['ตัวรายงานสัญญาณเสีย', 'ตัวรับส่งสัญญาณได้โดยไม่ต้องผ่าน X', 'เส้นทางจากตัวรับไปถึงตัวรายงานที่ทดสอบนี้ต้องอาศัย X', 'การกระตุ้นตัวรายงานโดยตรงไม่สำเร็จ', 'X ต้องทำงานหลังตัวรายงานสัญญาณ'], 2,
    'การกระตุ้นโดยตรงยืนยันว่าตัวรายงานยังทำงาน การปิด X จึงตัดการส่งสัญญาณในเส้นทางจากตัวรับถึงตัวรายงานที่ทดสอบ', 'CLO 1'],
  decisionDraft
];

const toQuestion = ([title, stem, choices, answer, rationale, clo]) => ({ title, stem, choices, answer, rationale, clo });
const approvedContent = [mechanisms, reasoning, decisions].flatMap((group, index) =>
  group.map(row => toQuestion([...row, 'CLO ' + (index + 1)])));
const pendingContent = reviewDrafts.map(toQuestion);

const simulatedContent = [
  toQuestion(simulatedClinical[0]),
  toQuestion(['เส้นทางส่งสัญญาณคู่ขนาน',
    'ในแบบจำลองเพื่อการเรียนรู้ เส้นทาง A หรือ B ต่างกระตุ้นตัวรายงานสัญญาณเดียวกันได้ สารทดสอบยับยั้งเฉพาะ A จากนั้นจึงกระตุ้น B คาดว่าจะเกิดอะไรขึ้น?',
    ['ตัวรายงานถูกกระตุ้นผ่าน B', 'ตัวรายงานไม่ส่งสัญญาณเพราะทั้งสองเส้นทางถูกยับยั้ง', 'เส้นทาง B ทำลายเส้นทาง A อย่างถาวร', 'ตัวรายงานส่งสัญญาณได้เองโดยไม่ขึ้นกับทั้งสองเส้นทาง', 'สารทดสอบเริ่มกระตุ้นเส้นทาง A'], 0,
    'เส้นทางใดเส้นทางหนึ่งก็กระตุ้นตัวรายงานได้ และ B ยังทำงานหลังจาก A ถูกยับยั้ง', 'CLO 1']),
  toQuestion(simulatedClinical[1])
];

return { approvedContent, pendingContent, simulatedContent };
})();
const module5 = (() => {
const { STUDENTS } = module1;
const { approvedContent, pendingContent } = module6;



const SEED_DATE = '2026-09-14T09:00:00.000Z';
const seedQuestionId = number => 'Q' + String(number).padStart(2, '0');

function createSeed() {
  const questions = [...approvedContent, ...pendingContent].map((item, index) => {
    const id = seedQuestionId(index + 1);
    const status = index < approvedContent.length ? 'approved' : 'pending';
    const revision = {
      ...item, choices: [...item.choices], id: id + '.r1', status, approvalOrder: 0,
      source: id === 'Q31' ? 'Predefined simulated AI' : 'Faculty authored', reviewNote: '', updatedAt: SEED_DATE, dataOrigin: 'SEED'
    };
    return { id, revisions: [revision], activeRevisionId: status === 'approved' ? revision.id : null,
      workingRevisionId: status === 'pending' ? revision.id : null };
  });
  const state = { version: 2, students: STUDENTS.map(item => ({ ...item })), questions, attempts: [], sessions: [], sequence: 0, questionNumber: questions.length };
  const sampleSets = [
    [[2, 3, 4, 5, 6], [11, 12, 13, 21, 22]],
    [[1, 4, 7, 12, 14], [17, 21, 23, 24, 29]],
    [[2, 3, 8, 11, 13], [15, 22, 24, 26, 28]]
  ];
  const alexResults = [[true, true, true, true, false], [true, true, false, false, true]];
  state.students.forEach((student, studentIndex) => {
    sampleSets[studentIndex % sampleSets.length].forEach((numbers, setIndex) => {
      const date = setIndex ? '2026-09-14T09:15:00.000Z' : '2026-09-12T09:15:00.000Z';
      const session = {
        id: 'P' + (++state.sequence), studentId: student.id, mode: 'daily', focus: setIndex ? 'CLO 2' : 'CLO 1',
        items: numbers.map(number => ({ questionId: seedQuestionId(number), revisionId: seedQuestionId(number) + '.r1' })),
        responses: {}, startedAt: date, completedAt: date, index: numbers.length - 1
      };
      numbers.forEach((number, index) => {
        const question = questions[number - 1];
        const correct = studentIndex === 0 ? alexResults[setIndex][index]
          : (studentIndex * 3 + index * 7 + setIndex) % 10 < (number <= 10 ? 8 : number <= 20 ? 7 : 5);
        const order = ++state.sequence;
        const answer = question.revisions[0].answer;
        const attempt = {
          id: 'A' + order, order, sessionId: session.id, studentId: student.id, ...session.items[index],
          answer: correct ? answer : (answer + 1) % 5, correct, at: date, dataOrigin: 'SEED'
        };
        state.attempts.push(attempt);
        session.responses[index] = attempt.id;
      });
      state.sessions.push(session);
    });
  });
  return state;
}

return { SEED_DATE, seedQuestionId, createSeed };
})();
const module9 = (() => {

// Exact V1 content used to identify unedited saved questions. Keep this archive fixed.
const approvedV1 = [
  {
    "title": "Receptor occupancy",
    "stem": "In a cell model, compound Luma fully occupies receptor R without activating it. Adding more of the model agonist shifts the response back toward its original maximum. Which mechanism fits these observations?",
    "choices": [
      "Luma destroys receptor R.",
      "Luma activates a separate pathway.",
      "Luma permanently removes receptors from the cell.",
      "Luma competes with the agonist at receptor R.",
      "Luma makes the signal independent of the agonist."
    ],
    "answer": 3,
    "rationale": "Occupation without activation and recovery at higher agonist levels support reversible competition at the receptor.",
    "clo": "CLO 1"
  },
  {
    "title": "Maximum effect",
    "stem": "In an assay, signal is measured from 0 to 100. At saturation, compound Rivo gives a signal of 100 and compound Pavo gives 55 even though both occupy all available receptors. Which conclusion follows?",
    "choices": [
      "Pavo cannot bind the receptor.",
      "Pavo has a lower maximum effect in this assay.",
      "Rivo must bind more slowly.",
      "Pavo has a greater maximum effect in every tissue.",
      "Both compounds have the same maximum effect."
    ],
    "answer": 1,
    "rationale": "Full occupancy with a smaller maximum signal demonstrates lower efficacy in this assay. The observation tells us nothing about binding speed.",
    "clo": "CLO 1"
  },
  {
    "title": "Transport blockade",
    "stem": "In a fictional cell, transporter T normally moves marker M from the outer fluid into the cell. Compound Oro selectively blocks T. Marker production and all other movement are fixed. Which immediate change is expected?",
    "choices": [
      "Reduced entry of M",
      "Faster entry of M",
      "Immediate reversal of T",
      "Faster breakdown of M outside the cell",
      "Increased production of M"
    ],
    "answer": 0,
    "rationale": "Blocking the stated inward transporter reduces movement of M into the cell while the other processes stay fixed.",
    "clo": "CLO 1"
  },
  {
    "title": "Enzyme inhibition",
    "stem": "Enzyme E converts precursor P into product Q. After adding fictional compound Zeta, P increases and Q decreases. Input of P and removal of Q are unchanged. Which change explains both findings?",
    "choices": [
      "Faster conversion from P to Q",
      "Reduced input of P",
      "Slower removal of Q",
      "Increased input of both P and Q",
      "Slower conversion from P to Q"
    ],
    "answer": 4,
    "rationale": "Reduced conversion leaves more precursor unused and produces less product.",
    "clo": "CLO 1"
  },
  {
    "title": "Pathway bypass",
    "stem": "The model pathway is sensor S → relay R → reporter light. Compound Vela blocks S. A separate switch activates R directly. What result most strongly supports the block being upstream of R?",
    "choices": [
      "Neither sensor stimulation nor the R switch restores the light.",
      "Sensor stimulation restores the light, but the R switch fails.",
      "Sensor stimulation fails, but the R switch restores the light.",
      "Sensor stimulation and the R switch both activate the reporter under Vela.",
      "Direct reporter activation restores the light, but the R switch fails."
    ],
    "answer": 2,
    "rationale": "Direct activation of R bypasses the sensor. A restored reporter shows that signaling downstream of the block can still operate.",
    "clo": "CLO 1"
  },
  {
    "title": "Washout experiment",
    "stem": "Compound Miro suppresses a fictional receptor response. The response returns to baseline after Miro is washed away. The model does not make new receptors during this experiment. What does this support?",
    "choices": [
      "Permanent removal of all receptors",
      "A reversible suppression in this model",
      "Irreversible receptor destruction",
      "A change that requires receptor synthesis",
      "A rise in the receptor response during exposure"
    ],
    "answer": 1,
    "rationale": "Recovery after washout without receptor replacement supports a reversible effect.",
    "clo": "CLO 1"
  },
  {
    "title": "Membrane transport observation",
    "stem": "In a simulator, pump X moves marker from a region of lower concentration into a region of higher concentration. The movement stops when the energy supply is removed. Which process best fits?",
    "choices": [
      "Passive flow down a gradient",
      "Simple diffusion through the membrane",
      "Flow with no net movement",
      "Energy-dependent active transport",
      "Energy-independent equilibration"
    ],
    "answer": 3,
    "rationale": "Movement against a concentration gradient that stops without energy is characteristic of active transport.",
    "clo": "CLO 1"
  },
  {
    "title": "Selective response",
    "stem": "Two cell lines are identical except that line A has receptor K and line B lacks it. Both have the same reporter. Fictional compound Neso activates the reporter only in line A. Which interpretation is best supported?",
    "choices": [
      "The reporter is absent from line B.",
      "Neso activates both lines equally.",
      "Activation in this model depends on the presence of K.",
      "Line A must take up less Neso.",
      "Neso blocks K in both lines."
    ],
    "answer": 2,
    "rationale": "The cells share the reporter and differ in K. Activation only in the line that expresses K supports receptor dependence in this model.",
    "clo": "CLO 1"
  },
  {
    "title": "Signal timing",
    "stem": "In a fictional stimulation assay, feedback signal F rises shortly after an initial peak. F inhibits the same relay that produced the peak. If only F is blocked, what change is most likely?",
    "choices": [
      "A weaker initial stimulus",
      "Immediate removal of the reporter",
      "A shorter relay response after the peak",
      "No relay response at any time",
      "A longer relay response after the peak"
    ],
    "answer": 4,
    "rationale": "F acts as a delayed brake. Blocking it extends the relay response after the initial peak.",
    "clo": "CLO 1"
  },
  {
    "title": "Receptor assay interpretation",
    "stem": "Compound Tavi binds a fictional receptor, but the downstream reporter stays silent. A control compound binds the same receptor and produces a signal in the same cells. Which claim is directly supported?",
    "choices": [
      "Receptor binding alone is insufficient to establish activation.",
      "The reporter is broken.",
      "Tavi cannot enter the assay mixture.",
      "All receptor binding activates the reporter.",
      "Tavi destroyed the receptor before it could bind."
    ],
    "answer": 0,
    "rationale": "Tavi binds without generating the reporter response, so binding and signaling are distinct observations.",
    "clo": "CLO 1"
  },
  {
    "title": "Characterize the symptom",
    "stem": "A person using SIM-A reports afternoon dizziness. The fictional assessment distinguishes dizziness on standing from spinning at rest. Which question best distinguishes those patterns?",
    "choices": [
      "Has SIM-A helped your original concern?",
      "Does the dizziness occur when standing, or does it feel like spinning while you are at rest?",
      "How long have you used this pharmacy?",
      "Do you prefer to discuss the medicine in writing?",
      "What time did you collect SIM-A?"
    ],
    "answer": 1,
    "rationale": "The position and activity at symptom onset distinguish the two patterns defined in the case.",
    "clo": "CLO 2"
  },
  {
    "title": "Reconcile the medication history",
    "stem": "A profile lists SIM-C as active. The person reports replacing it with SIM-D last week. The reconciliation rule records what the person uses and flags discrepancies. What should the pharmacist record?",
    "choices": [
      "SIM-D as reported in use and SIM-C as a discrepancy to verify.",
      "SIM-C as the only current agent.",
      "Both agents as confirmed in use.",
      "SIM-D as stopped because it is absent from the profile.",
      "Neither agent until the profile is updated."
    ],
    "answer": 0,
    "rationale": "The reported current agent belongs in the history. The conflict with the profile is flagged for verification.",
    "clo": "CLO 2"
  },
  {
    "title": "Build the symptom timeline",
    "stem": "The simulation asks whether a new symptom followed first use of SIM-E. SIM-E was supplied Monday, first used Wednesday, and the symptom began Tuesday. What does the timeline show?",
    "choices": [
      "The symptom followed first use by a day.",
      "Supply on Monday establishes exposure.",
      "The symptom and first use occurred together.",
      "The symptom preceded first use.",
      "The timeline establishes that SIM-E caused the symptom."
    ],
    "answer": 3,
    "rationale": "Exposure starts at first use on Wednesday. The symptom began Tuesday, a day earlier.",
    "clo": "CLO 2"
  },
  {
    "title": "Assess a suspected reaction",
    "stem": "SIM-A was unchanged. SIM-B began three days before review. A symptom began one day after first use and matches SIM-B’s fictional profile. The case rule treats timing as a clue. What is supported?",
    "choices": [
      "SIM-B is confirmed as the cause.",
      "SIM-A is the stronger candidate because it was used longer.",
      "SIM-B is a plausible suspect and the cause remains unconfirmed.",
      "The profile match makes the timing irrelevant.",
      "SIM-B is ruled out because the symptom was delayed."
    ],
    "answer": 2,
    "rationale": "Timing and profile match support suspicion. Other explanations still need to be considered.",
    "clo": "CLO 2"
  },
  {
    "title": "Recognize a possible interaction",
    "stem": "The simulation lists one interaction: concurrent SIM-F and SIM-G may raise marker H. The person reports both in use and H has risen. Which finding should the pharmacist flag?",
    "choices": [
      "A confirmed reaction to SIM-G alone.",
      "A failure to use SIM-F.",
      "An interaction between SIM-F and every active agent.",
      "A reason to disregard marker H.",
      "A possible SIM-F and SIM-G interaction."
    ],
    "answer": 4,
    "rationale": "The two reported agents and direction of the marker change match the fictional interaction rule.",
    "clo": "CLO 2"
  },
  {
    "title": "Interpret a fictional marker",
    "stem": "For this case, marker J is a response indicator. A change of at least 3 points downward meets the response rule. J went from 12 to 10. How should it be classified?",
    "choices": [
      "Response met because J decreased.",
      "Response threshold not met because J fell by 2.",
      "Response met because the final value is 10.",
      "Worsening because the change is negative.",
      "Unevaluable because the outcome has not been measured at a third time point."
    ],
    "answer": 1,
    "rationale": "The measured drop is 2 points. The fictional rule requires a reduction of at least 3.",
    "clo": "CLO 2"
  },
  {
    "title": "Assess treatment response",
    "stem": "After SIM-H, the simulation target is improvement in both symptom rating and ability to complete a routine task. Symptoms improve, but task ability is unchanged. What is the best assessment?",
    "choices": [
      "Partial improvement with the combined target still unmet.",
      "Full response because one measure improved.",
      "Full response because function did not worsen.",
      "No improvement on either measure.",
      "The symptom rating is invalid because the task is unchanged."
    ],
    "answer": 0,
    "rationale": "One measure improved. The target requires improvement in both.",
    "clo": "CLO 2"
  },
  {
    "title": "Identify an adherence barrier",
    "stem": "A person understands the purpose of SIM-J and wants to continue it. Rotating shifts make the fixed reminder arrive while their phone is inaccessible. Which barrier is described?",
    "choices": [
      "Concern about the purpose of SIM-J.",
      "A preference to stop the medicine.",
      "A reminder that does not fit the daily routine.",
      "Difficulty distinguishing two medicine containers.",
      "Inability to obtain a supply."
    ],
    "answer": 2,
    "rationale": "The report identifies reminder access and shift schedules as the practical barrier.",
    "clo": "CLO 2"
  },
  {
    "title": "Medication transition review",
    "stem": "In this teaching case SIM-K and SIM-L serve the same fictional role. The plan lists SIM-L as replacing SIM-K, but the person reports using both after the switch. Which issue merits review first?",
    "choices": [
      "An untreated target because both agents are listed.",
      "A suspected reaction despite no symptoms being reported.",
      "A missing baseline for an unrelated marker.",
      "Possible duplicate therapy after the planned replacement.",
      "Intentional combination therapy because both appear in the history."
    ],
    "answer": 3,
    "rationale": "The plan describes replacement. Concurrent use suggests the previous agent may have been continued unintentionally.",
    "clo": "CLO 2"
  },
  {
    "title": "Prioritize missing information",
    "stem": "A proposed simulation choice is excluded only when marker R is positive. Goal alignment and medication history are already confirmed. R was collected, but its result is unavailable. What information is needed before selecting the option?",
    "choices": [
      "The confirmed treatment goal.",
      "The verified list of active medicines.",
      "The date the marker sample was collected.",
      "The result of a marker outside the selection rule.",
      "The verified result for marker R."
    ],
    "answer": 4,
    "rationale": "Marker R is the unresolved condition that can exclude the option.",
    "clo": "CLO 2"
  },
  {
    "title": "Select for target M",
    "stem": "The target is M. Marker K is positive and SIM-D is in use. Select an option that matches M and passes all restrictions. T1 targets M and excludes K-positive cases. T2 targets M with no restrictions. T3 targets M and excludes SIM-D. T4 targets N and T5 targets P.",
    "choices": [
      "SIM-T1",
      "SIM-T3",
      "SIM-T4",
      "SIM-T5",
      "SIM-T2"
    ],
    "answer": 4,
    "rationale": "SIM-T2 matches M and passes both the marker and medication checks.",
    "clo": "CLO 3"
  },
  {
    "title": "Respect an exclusion",
    "stem": "SIM-U is the only listed option. It meets the goal but is excluded when marker L is positive. L is positive. The protocol permits holding selection and referring for reassessment when no listed alternative qualifies. What is the next action?",
    "choices": [
      "Choose SIM-U because it matches the goal.",
      "Choose SIM-U and recheck L afterward.",
      "Hold selection and request reassessment.",
      "Assume that L is negative without a new result.",
      "Substitute an option outside the teaching list."
    ],
    "answer": 2,
    "rationale": "The exclusion applies before selection. The protocol gives reassessment as the next action when no option qualifies.",
    "clo": "CLO 3"
  },
  {
    "title": "Match a patient preference",
    "stem": "Two fictional options meet the clinical rules. SIM-V requires an in-person check-in and SIM-W permits a remote check-in. The case asks the pharmacist to honor the stated preference when both options qualify. The person prefers remote. What should be offered?",
    "choices": [
      "SIM-V because it adds a visit.",
      "SIM-W with remote check-in.",
      "Either option without discussing check-in.",
      "Both options together.",
      "Neither option because a preference was stated."
    ],
    "answer": 1,
    "rationale": "Both options qualify. SIM-W matches the stated preference for remote check-in.",
    "clo": "CLO 3"
  },
  {
    "title": "Medication compatibility review",
    "stem": "SIM-X and SIM-Y both cover the target. SIM-X is incompatible with current SIM-D. SIM-Y is compatible. The scenario requires SIM-D to stay in use. Which choice follows the rules?",
    "choices": [
      "Choose SIM-X and retain SIM-D.",
      "Choose both SIM-X and SIM-Y.",
      "Stop SIM-D to allow SIM-X.",
      "Choose SIM-Y and retain SIM-D.",
      "Wait for an interaction before selecting."
    ],
    "answer": 3,
    "rationale": "SIM-Y meets the target without triggering the listed incompatibility or changing SIM-D.",
    "clo": "CLO 3"
  },
  {
    "title": "Weigh a defined trade-off",
    "stem": "Every option meets the fictional target. Assessment must occur within 3 time units. Among eligible options, choose the one requiring the fewest check-ins. The pairs show check-ins and assessment time. Which option fits?",
    "choices": [
      "3 / 2",
      "2 / 3",
      "4 / 1",
      "2 / 4",
      "1 / 5"
    ],
    "answer": 1,
    "rationale": "Options D and E take longer than 3 time units. Among A, B and C, option B requires the fewest check-ins.",
    "clo": "CLO 3"
  },
  {
    "title": "Modify a plan after a new finding",
    "stem": "SIM-P is in use. When marker V becomes positive the simulation rule requires replacing SIM-P with compatible SIM-Q. A verified result is positive. What modification follows?",
    "choices": [
      "Replace SIM-P with SIM-Q.",
      "Keep SIM-P alone.",
      "Add SIM-Q while keeping SIM-P.",
      "Switch to unlisted SIM-R.",
      "Ignore the verified result until symptoms change."
    ],
    "answer": 0,
    "rationale": "The verified positive marker triggers the specified replacement of SIM-P with SIM-Q.",
    "clo": "CLO 3"
  },
  {
    "title": "Choose a monitoring plan",
    "stem": "The model says a concerning change first appears in marker Z before symptoms. A monitoring plan must record baseline Z and check it again at the next review. Which plan meets both requirements?",
    "choices": [
      "Record symptoms alone at the next review.",
      "Record Z only if symptoms appear.",
      "Record Z only at baseline.",
      "Record a different marker at both visits.",
      "Record Z now and at the next review."
    ],
    "answer": 4,
    "rationale": "The rule requires two Z measurements, one at baseline and one at the next review.",
    "clo": "CLO 3"
  },
  {
    "title": "Use the stated priority",
    "stem": "SIM-R and SIM-S both meet the fictional target. SIM-R has a simpler follow-up process but lacks the learner’s preferred written guide. SIM-S has a written guide but requires more follow-up. The person ranks written material above convenience. Which plan should be offered?",
    "choices": [
      "SIM-S and explain its follow-up requirement.",
      "SIM-R based on follow-up alone.",
      "SIM-R without describing the trade-off.",
      "Both agents to capture both benefits.",
      "Defer solely because the preference differs from yours."
    ],
    "answer": 0,
    "rationale": "SIM-S meets the goal and the higher-ranked preference. Explaining follow-up makes the trade-off clear.",
    "clo": "CLO 3"
  },
  {
    "title": "Counsel using teach-back",
    "stem": "In a fictional simulation, the next review includes bringing the simulation record card and an updated medication list. Which prompt best checks that the person knows what to bring?",
    "choices": [
      "Do you understand the instructions?",
      "Can you repeat the name of the pharmacist?",
      "Do you usually remember appointments?",
      "What will you bring to the next review?",
      "Would you like me to repeat the instructions louder?"
    ],
    "answer": 3,
    "rationale": "An open teach-back question lets the person explain the action in their own words.",
    "clo": "CLO 3"
  },
  {
    "title": "Reassess an unmet target",
    "stem": "At review, SIM-N has not met the fictional response target. The teaching protocol says to verify actual use and repeat the outcome measure before changing the plan. What should happen next?",
    "choices": [
      "Switch immediately to another listed agent.",
      "Keep the plan indefinitely without checking the result.",
      "Confirm use and repeat the outcome measure.",
      "Declare a response based on time in use.",
      "Repeat the outcome without checking actual use."
    ],
    "answer": 2,
    "rationale": "Both checks are specified before a change. They help interpret why the target appears unmet.",
    "clo": "CLO 3"
  }
];

const pendingV1 = [
  {
    "title": "Assess a new symptom",
    "stem": "SIM-A and SIM-B both started Monday. A symptom matching both fictional profiles appeared Tuesday. The case rule gives both agents equal weight on this evidence. What should the pharmacist document?",
    "choices": [
      "Both agents are possible causes. Gather information that could distinguish them.",
      "Attribute the symptom to SIM-A because its profile matches.",
      "Attribute the symptom to SIM-B because the symptom followed first use.",
      "Record a confirmed interaction between the two agents.",
      "Rule out both agents until one can be distinguished."
    ],
    "answer": 0,
    "rationale": "The agents have the same start date and both profiles match. Neither finding distinguishes them. Seek additional information, such as earlier exposure or another explanation.",
    "clo": "CLO 2"
  },
  {
    "title": "Check reporter dependence",
    "stem": "A simulated receptor feeds a reporter through relay X. When X is disabled, receptor activation produces no reporter signal. The reporter still turns on when activated directly. Which conclusion fits?",
    "choices": [
      "The reporter is broken.",
      "The receptor can signal without X.",
      "X is required for the tested receptor-to-reporter route.",
      "Direct activation failed.",
      "X must act after the reporter."
    ],
    "answer": 2,
    "rationale": "The reporter passes its direct control. Disabling X interrupts the tested route from receptor to reporter.",
    "clo": "CLO 1"
  },
  {
    "title": "Select a compatible option",
    "stem": "Choose one agent that covers M and N and is compatible with current SIM-D. Combining agents is prohibited. SIM-J covers M only. SIM-K covers both and is compatible. SIM-L covers both but is incompatible. SIM-M covers N only. SIM-N covers neither.",
    "choices": [
      "SIM-J",
      "SIM-K",
      "SIM-L",
      "SIM-M",
      "SIM-N"
    ],
    "answer": 1,
    "rationale": "SIM-K is the only single option that covers both targets and is compatible with SIM-D.",
    "clo": "CLO 3"
  }
];

const simulatedV1 = [
  {
    "title": "Clarify conflicting reports",
    "stem": "The person reports stopping SIM-G. Their caregiver says the person may still be using it. The simulation rule requires keeping conflicting reports and verifying current use. What should the pharmacist record?",
    "choices": [
      "Record SIM-G as confirmed stopped based on the person’s report.",
      "Record SIM-G as confirmed active based on the caregiver’s report.",
      "Keep the caregiver’s report and remove the person’s account.",
      "Document both reports and flag current use for verification.",
      "Omit SIM-G until both accounts agree."
    ],
    "answer": 3,
    "rationale": "Both reports are relevant and current use remains uncertain. Preserve both accounts and verify the discrepancy.",
    "clo": "CLO 2"
  },
  {
    "title": "Trace parallel pathways",
    "stem": "In a teaching model, either route A or route B can activate the same reporter. A test compound blocks route A only. Route B is then stimulated. What is predicted?",
    "choices": [
      "The reporter activates through B.",
      "The reporter stays off because both routes are blocked.",
      "Route B permanently destroys route A.",
      "The reporter becomes independent of both routes.",
      "The test compound begins activating A."
    ],
    "answer": 0,
    "rationale": "The model permits either route to activate the reporter, and B remains available after A is blocked.",
    "clo": "CLO 1"
  },
  {
    "title": "Reassess after a verified result",
    "stem": "Actual use of the fictional SIM-N plan is confirmed. A repeat assessment still shows the target is unmet. The protocol permits considering a qualifying alternative once both checks are complete. What is the next action?",
    "choices": [
      "Continue the current plan because actual use is confirmed.",
      "Declare the target met because the result was repeated.",
      "Consider an alternative that meets the case criteria.",
      "Choose any alternative without checking eligibility.",
      "Postpone consideration until the current plan reaches the target."
    ],
    "answer": 2,
    "rationale": "Actual use and the repeated unmet result satisfy both checks. The rule allows considering alternatives that meet the case criteria.",
    "clo": "CLO 3"
  }
];

return { approvedV1, pendingV1, simulatedV1 };
})();
const module8 = (() => {
const { SIM_AI } = module1;
const { approvedContent, pendingContent, simulatedContent } = module6;
const { approvedV1, pendingV1, simulatedV1 } = module9;
const { SEED_DATE, seedQuestionId } = module5;





const thaiSeed = [...approvedContent, ...pendingContent];
const stock = new Map([...approvedV1, ...pendingV1].map((original, index) => {
  const id = seedQuestionId(index + 1);
  return [id, {
    original, translated: thaiSeed[index],
    status: index < approvedV1.length ? 'approved' : 'pending',
    source: id === 'Q31' ? SIM_AI : 'Faculty authored'
  }];
}));
// Match older wording only for untouched stock that is not referenced by a practice set.
const previousThai = new Map([
  ['Q24',{...thaiSeed[23],rationale:"SIM-Y ตรงเป้าหมายและใช้ร่วมกับ SIM-D ได้ตามกติกา จึงไม่ต้องเปลี่ยนการใช้ SIM-D"}],
  ['Q31',{...thaiSeed[30],stem:thaiSeed[30].stem.replace("จากข้อมูลที่มี ยังระบุไม่ได้ว่ายาตัวใดน่าสงสัยกว่ากัน เภสัชกรควรบันทึกข้อสรุปใด?", "กติกาให้น้ำหนักกับทั้งสองตัวเท่ากันจากข้อมูลนี้ เภสัชกรควรบันทึกอย่างไร?")}]
]);
const mockDrafts = new Map(simulatedV1.map((original, index) =>
  [original.title, { original, translated: simulatedContent[index] }]));

function sameContent(revision, original) {
  return revision.title === original.title && revision.stem === original.stem
    && revision.clo === original.clo && revision.answer === original.answer
    && revision.rationale === original.rationale && revision.choices.length === original.choices.length
    && revision.choices.every((choice, index) => choice === original.choices[index]);
}

function originalQuestion(question, revision) {
  const seed = stock.get(question.id);
  if (seed && revision.dataOrigin === 'SEED' && revision.updatedAt === SEED_DATE
    && revision.status === seed.status && revision.source === seed.source && revision.approvalOrder === 0) {
    const previous = previousThai.get(question.id);
    return previous && sameContent(revision,previous) ? {...seed,original:previous} : seed;
  }
  if (revision.dataOrigin === 'DEMO_INTERACTION' && revision.source === SIM_AI && revision.status === 'draft') {
    return mockDrafts.get(revision.title);
  }
}

function localizeSavedSeed(state) {
  const referenced = new Set(state.attempts.map(attempt => attempt.revisionId));
  for (const session of state.sessions) {
    for (const item of session.items) referenced.add(item.revisionId);
  }

  for (const question of state.questions) {
    const [revision] = question.revisions;
    // A saved practice set or submission keeps the original wording as well as its option indices.
    if (question.revisions.length !== 1 || revision.id !== question.id + '.r1'
      || revision.reviewNote || referenced.has(revision.id)) continue;

    const entry = originalQuestion(question, revision);
    if (!entry || !sameContent(revision, entry.original)) continue;
    const { translated } = entry;
    if (translated.clo !== revision.clo || translated.answer !== revision.answer
      || translated.choices.length !== revision.choices.length) continue;

    const { title, stem, choices, rationale } = translated;
    Object.assign(revision, { title, stem, choices: [...choices], rationale });
  }
  return state;
}

return { localizeSavedSeed };
})();
const module4 = (() => {
const { STORAGE_KEY } = module1;
const { createSeed, SEED_DATE } = module5;
const { localizeSavedSeed } = module8;




const BACKUP_KEY = STORAGE_KEY + '-last-good';
const clone = value => JSON.parse(JSON.stringify(value));
const pack = (state, generation) => JSON.stringify({ generation, state });
const temporaryWarning = 'กำลังใช้งานชั่วคราว เบราว์เซอร์บันทึกการเปลี่ยนแปลงไม่ได้ ข้อมูลที่เพิ่งทำอาจหายเมื่อโหลดหน้าใหม่';
const recoveryWarning = 'เปิดข้อมูลที่บันทึกไว้ไม่ได้ ข้อมูลเดิมยังอยู่ การเปลี่ยนแปลงในโหมดกู้คืนจะอยู่ชั่วคราว';

function isState(state) {
  if (![1,2].includes(state?.version) || !Number.isSafeInteger(state.sequence) || !Number.isSafeInteger(state.questionNumber)
    || !['questions','attempts','sessions','students'].every(key => Array.isArray(state[key]))
    || !state.students.some(student => student?.id === 'S01' && typeof student.name === 'string')) return false;
  const revisions = new Map();
  for (const question of state.questions) {
    if (!question?.id || !Array.isArray(question.revisions) ||
      !question.revisions.every(item => item?.id && typeof item.stem === 'string' && Array.isArray(item.choices) && item.choices.length === 5)) return false;
    const ids = new Set(question.revisions.map(item => item.id));
    if ([question.activeRevisionId,question.workingRevisionId].some(id => id && !ids.has(id))) return false;
    revisions.set(question.id, ids);
  }
  const validRef = item => revisions.get(item?.questionId)?.has(item.revisionId);
  return state.attempts.every(item => validRef(item) && Number.isInteger(item.order)) &&
    state.sessions.every(item => item?.responses && Array.isArray(item.items) && item.items.length &&
      item.items.every(validRef) && Number.isInteger(item.index) && item.index >= 0 && item.index < item.items.length);
}

function migrate(state) {
  if (state.version === 2) return state;
  const seed = createSeed();
  const seededIds = new Set(seed.attempts.map(item => item.id));
  for (const attempt of state.attempts) attempt.dataOrigin = seededIds.has(attempt.id) ? 'SEED' : 'DEMO_INTERACTION';
  // Preserve the exact revisions and option indices referenced by saved practice.
  for (const question of state.questions) {
    const baseline = seed.questions.find(item => item.id === question.id)?.revisions[0];
    for (const revision of question.revisions) {
      revision.dataOrigin = revision.updatedAt === SEED_DATE && baseline?.id === revision.id ? 'SEED' : 'DEMO_INTERACTION';
      if (revision.source === 'AI mock · Simulated') revision.source = 'Predefined simulated AI';
    }
  }
  const attempts = new Map(state.attempts.map(item => [item.id,item]));
  for (const session of state.sessions) {
    const last = session.items.length - 1;
    const finalAttempt = attempts.get(session.responses[last]);
    if (!session.completedAt && finalAttempt) session.completedAt = finalAttempt.at ?? session.startedAt;
  }
  state.version = 2;
  return state;
}

function decode(raw) {
  const parsed = JSON.parse(raw);
  const enveloped = parsed && Object.hasOwn(parsed, 'generation');
  const { generation, state } = enveloped ? parsed : { generation:0, state:parsed };
  if (!Number.isSafeInteger(generation) || generation < 0 || !isState(state)) throw Error('อ่านข้อมูลสำรองชุดนี้ไม่ได้');
  return { generation, state:localizeSavedSeed(migrate(state)) };
}

function openDemo(storage) {
  return {
    load() {
      let raw;
      try {
        raw = storage.getItem(STORAGE_KEY);
      } catch {
        return {state:createSeed(), mode:'temporary', warning:temporaryWarning};
      }
      if (raw === null || raw === undefined) return {state:createSeed(), mode:'ready', generation:0, raw:null, warning:''};
      try {
        return { ...decode(raw), mode:'ready', raw, warning:'' };
      } catch {
        try {
          const backup = storage.getItem(BACKUP_KEY);
          return { ...decode(backup), mode:'recovery', warning:recoveryWarning };
        } catch {
          return {state:createSeed(), mode:'recovery', warning:recoveryWarning};
        }
      }
    },
    refresh(snapshot) {
      if (snapshot.mode !== 'ready') return snapshot;
      try {
        const raw = storage.getItem(STORAGE_KEY) ?? null;
        if (raw === null || raw === snapshot.raw) return snapshot;
        const latest = this.load();
        return latest.mode === 'ready' ? latest : snapshot;
      } catch {
        return snapshot;
      }
    },
    backup(snapshot) {
      if (snapshot.mode === 'recovery') {
        const raw = storage.getItem(BACKUP_KEY);
        decode(raw);
        return raw;
      }
      return snapshot.raw ?? pack(snapshot.state, snapshot.generation ?? 0);
    },
    commit(snapshot, change, { reset = false } = {}) {
      if (reset && snapshot.mode !== 'ready') return {snapshot, saved:false, blocked:'คืนค่าไม่ได้ เพราะต้องอ่านและบันทึกข้อมูลได้ก่อน ข้อมูลปัจจุบันยังอยู่'};
      if (snapshot.mode === 'ready') {
        try {
          const current = storage.getItem(STORAGE_KEY) ?? null;
          if (current !== snapshot.raw) {
            return {snapshot:this.load(), saved:false, blocked:'ข้อมูลเปลี่ยนจากอีกแท็บ โหลดข้อมูลล่าสุดให้แล้ว กรุณาลองอีกครั้ง'};
          }
        } catch {
          if (reset) return {snapshot,saved:false,blocked:'ตรวจสอบพื้นที่บันทึกไม่ได้ ข้อมูลปัจจุบันยังอยู่'};
          return this.commit({...snapshot,mode:'temporary',warning:temporaryWarning},change);
        }
      }
      const draft = clone(snapshot.state);
      const result = change(draft);
      if (result === false) return {snapshot, saved:false, result};
      const state = reset ? createSeed() : draft;
      if (snapshot.mode !== 'ready') return {snapshot:{...snapshot,state}, result, saved:false};
      const generation = snapshot.generation + 1;
      const raw = pack(state,generation);
      try {
        if (reset || snapshot.raw !== null) storage.setItem(BACKUP_KEY, this.backup(snapshot));
        if ((storage.getItem(STORAGE_KEY) ?? null) !== snapshot.raw) {
          return {snapshot:this.load(), saved:false, blocked:'ข้อมูลเปลี่ยนจากอีกแท็บ โหลดข้อมูลล่าสุดให้แล้ว กรุณาลองอีกครั้ง'};
        }
        storage.setItem(STORAGE_KEY,raw);
        return {snapshot:{state,generation,raw,mode:'ready',warning:''}, result, saved:true};
      } catch {
        return reset
          ? {snapshot, saved:false, blocked:'บันทึกสำเนาหรือข้อมูลตั้งต้นไม่ได้ ข้อมูลปัจจุบันยังอยู่'}
          : {snapshot:{...snapshot,state,mode:'temporary',warning:temporaryWarning}, result, saved:false};
      }
    }
  };
}

return { BACKUP_KEY, openDemo };
})();
const module10 = (() => {
const { CLOS, COURSE, DEMO_STUDENT } = module1;
const { level } = module3;



const glyphs = {
  leafbook: '<path d="M12 20c-2.7-2-5.5-2.5-10-2V7c4.5-.5 7.3.4 10 3 2.7-2.6 5.5-3.5 10-3v11c-4.5-.5-7.3 0-10 2Zm0-10v10"/><path d="M13 8c0-4 2.3-6 7-6-1 3.5-3.5 5.7-7 6Z" fill="currentColor" stroke="none"/>' ,
  cap: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3.3 3 8.7 3 12 0v-5m4-2v6"/>',
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  route: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H16a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h7.5"/>',
  practice: '<path d="M12.5 2 4 13h7l-.5 9L20 11h-7l-.5-9Z"/>',
  mastery: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart: '<path d="M3 3v18h18M8 16v-3m5 3V8m5 8V5"/>',
  book: '<path d="M12 5v15m0-15a8 8 0 0 0-8-1v14a8 8 0 0 1 8 2m0-15a8 8 0 0 1 8-1v14a8 8 0 0 0-8 2"/>',
  queue: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2m-6 5h6m-6 5h6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20v-2a7 5 0 0 1 14 0v2"/>',
  users: '<circle cx="9" cy="8" r="3.1"/><path d="M3 20v-2a6 4 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  reset: '<path d="M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  sparkle: '<path d="M12 3c0 6-3 9-9 9 6 0 9 3 9 9 0-6 3-9 9-9-6 0-9-3-9-9Z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  edit: '<path d="m4 16 11-11 4 4L8 20H4v-4Zm9-9 4 4"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4m-9 4h6m-6 4h6"/>'
};
const icon = (name, size = 20) => '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + glyphs[name] + '</svg>';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const letter = index => String.fromCharCode(65 + index);

const pct = (value, empty = 'ยังไม่ประเมิน') => value === null ? empty : value.toFixed(1) + '%';
const number = value => Number(value).toLocaleString('th-TH');
const thaiDates = new Intl.DateTimeFormat('th-TH', {
  day:'numeric', month:'short', year:'numeric', timeZone:'Asia/Bangkok'
});
const formatDate = value => Number.isFinite(Date.parse(value)) ? thaiDates.format(new Date(value)) : 'ไม่ระบุวันที่';
const findClo = id => CLOS.find(clo => clo.id === id);
const badge = (text, tone = 'neutral') => '<span class="badge ' + tone + '">' + esc(text) + '</span>';
const cloChip = id => badge(id,findClo(id)?.color ?? 'neutral');
const masteryBadge = value => {
  const status = level(value);
  return badge(status.name,status.tone);
};
const demoStudent = state => state.students.find(item => item.id === DEMO_STUDENT);
const subjectArt = (name,classes = '') => '<span aria-hidden="true" class="subject-art art-' + esc(name) + ' ' + esc(classes) + '"></span>';

const MENUS = {
  student: [['dashboard','หน้าแรก','dashboard'],['journey','เส้นทางการเรียนรู้','route','เส้นทาง'],['practice','ฝึกทำโจทย์','practice','ฝึกโจทย์'],['mastery','ผลการเรียน','mastery']],
  faculty: [['overview','ภาพรวม','dashboard'],['analytics','วิเคราะห์ราย CLO','chart','ราย CLO'],['bank','คลังข้อสอบ','book','คลังข้อสอบ'],['queue','ตรวจข้อสอบ','queue']]
};
const roleLabel = { student:'นักศึกษา', faculty:'อาจารย์' };

const routeLink = (role,page,label,classes = 'btn secondary',end = '') =>
  '<a class="' + classes + '" href="#' + role + '/' + page + '">' + esc(label) + (end ? icon(end,17) : '') + '</a>';
const button = (label,action,classes = 'btn primary',glyph = '',id = '') =>
  '<button type="button" class="' + classes + '" data-action="' + action + '"' + (id ? ' data-id="' + esc(id) + '"' : '') + '>' +
  (glyph ? icon(glyph,17) : '') + esc(label) + '</button>';

function shell(role,page,content,pending,warning,recoveryAction = '',mode = 'ready') {
  const storageNote = mode === 'ready' ? 'ผลฝึกเก็บในเบราว์เซอร์นี้เท่านั้น' : 'ผลฝึกรอบนี้อยู่ชั่วคราวในแท็บนี้';
  const menu = MENUS[role];
  const nav = menu.map(([slug,label,glyph,short]) =>
    '<a class="nav-link" href="#' + role + '/' + slug + '"' + (page === slug ? ' aria-current="page"' : '') +
    ' aria-label="' + esc(label) + '">' + icon(glyph,19) + '<span class="nav-full">' + esc(label) + '</span><span class="nav-short">' +
    esc(short ?? label) + '</span>' + (slug === 'queue' && pending ? '<span class="nav-count" aria-hidden="true">' + pending + '</span>' : '') +
    '</a>').join('');
  const switches = Object.entries(roleLabel).map(([value,label]) =>
    '<a href="#' + value + '/' + MENUS[value][0][0] + '"' + (value === role ? ' aria-current="true"' : '') + '>' + esc(label) + '</a>').join('');
  return '<header class="topbar"><div class="top-inner container"><div class="identity"><a class="wordmark" href="#' + role + '/' + menu[0][0] +
    '"><span class="brand-symbol">' + icon('leafbook',26) + '</span><span>MasteryOS</span></a><span class="demo-label"><span aria-hidden="true"></span>ข้อมูลจำลอง</span></div>' +
    '<nav class="navigation" aria-label="เมนู' + roleLabel[role] + '">' + nav + '</nav><nav class="role-switch" aria-label="สลับบทบาท">' + switches +
    '</nav></div></header><main id="main" tabindex="-1" class="main page-' + page + '">' +
    (warning ? '<div class="container"><div class="notice warning" role="status">' + icon('info',18) + '<span>' + esc(warning) + '</span>' + recoveryAction + '</div></div>' : '') +
    content + '</main><footer class="site-footer container"><span>MasteryOS · AMEE</span><span>ข้อมูลจำลอง · ' + storageNote + '</span></footer>';
}

const heading = (title,description = '',actions = '') =>
  '<div class="page-heading"><div><h1>' + esc(title) + '</h1>' + (description ? '<p>' + esc(description) + '</p>' : '') +
  '</div>' + (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>';
const cardHead = (title,description = '',end = '') =>
  '<div class="card-head"><div><h2>' + esc(title) + '</h2>' + (description ? '<p>' + esc(description) + '</p>' : '') + '</div>' + end + '</div>';
const empty = (title,description,action = '') =>
  '<div class="empty"><span class="tile neutral">' + icon('file',22) + '</span><h3>' + esc(title) + '</h3><p>' + esc(description) + '</p>' + action + '</div>';

return { icon, esc, letter, pct, number, formatDate, findClo, badge, cloChip, masteryBadge, demoStudent, subjectArt, MENUS, routeLink, button, shell, heading, cardHead, empty };
})();
const module12 = (() => {
const { DEMO_STUDENT, SIMULATION_NOTICE } = module1;
const { currentSession, findRevision, mastery, practiceItems, recommend, sessionStats } = module3;
const { badge, button, cardHead, cloChip, empty, esc, findClo, heading, icon, letter, pct, routeLink, subjectArt } = module10;




function practiceLabel(mode = 'daily', clo) {
  const name = findClo(clo)?.name;
  if (mode === 'review') return name ? 'ทบทวน · ' + name : 'ทบทวนคำตอบ';
  return mode === 'clo' ? 'ฝึก · ' + name : 'ฝึกทำโจทย์';
}

function priorBadge(prior) {
  const labels = { new:['ข้อใหม่','teal'], incorrect:['ครั้งก่อนตอบไม่ถูก','amber'], correct:['เคยตอบถูก','blue'] };
  const entry = labels[prior];
  return entry ? badge(...entry) : '';
}

const notice = () => `<p class="simulation-caption">${esc(SIMULATION_NOTICE)}</p>`;
const olderRevision = revision => revision.status === 'superseded'
  ? '<p class="simulation-caption"><strong>ข้อสอบฉบับก่อนหน้า</strong> เก็บโจทย์และคำอธิบายไว้ในประวัติ และไม่นำมาคิดคะแนนปัจจุบัน</p>' : '';

function progressText(session,total) {
  const sent = session ? Object.keys(session.responses).length : 0;
  const skipped = session?.skipped?.length ?? 0;
  return 'ส่งคำตอบแล้ว ' + sent + '/' + total + ' ข้อ' + (skipped ? ' · ข้าม ' + skipped + ' ข้อ' : '');
}

function progressTrail(session,total) {
  return `<ol class="step-trail" aria-hidden="true">${Array.from({length:total},(_,index) => {
    const answered = session && Object.hasOwn(session.responses,index);
    const skipped = session?.skipped?.includes(index);
    const step = answered ? ' done' : skipped ? ' skipped' : '';
    return `<li class="step${step}">${answered ? icon('check',16) : skipped ? '–' : index + 1}</li>`;
  }).join('')}</ol>`;
}

function options(revision,submission,selection) {
  return '<fieldset class="option-list"><legend class="sr-only">เลือกคำตอบหนึ่งข้อ</legend>' + revision.choices.map((choice,index) => {
    const correct = submission && index === revision.answer;
    const incorrect = submission && submission.answer === index && !submission.correct;
    const result = correct ? 'คำตอบที่ถูก' : incorrect ? 'คำตอบที่เลือก' : '';
    return `<label class="choice${correct ? ' correct' : incorrect ? ' incorrect' : ''}"><input type="radio" name="choice" value="${index}"${submission ? ' disabled' : ''}${(submission?.answer ?? selection) === index ? ' checked' : ''}><span class="letter">${letter(index)}</span><span>${esc(choice)}</span>${result ? `<span class="option-result">${icon(correct ? 'check' : 'close',18)}<span>${result}</span></span>` : ''}</label>`;
  }).join('') + '</fieldset>';
}

function setScore(state,session) {
  const result = sessionStats(state,session);
  const label = result.assessed ? 'ตอบถูก ' + result.correct + ' จาก ' + result.assessed + ' ข้อที่ส่ง' : 'ยังไม่มีคำตอบสำหรับประเมินผล';
  return `<strong>${label}</strong> <span class="muted">· ${pct(result.percent,'N/A')}${result.skipped ? ' · ข้าม ' + result.skipped + ' ข้อ' : ''}</span>`;
}

function historyAnswers(state,session,firstMiss = -1) {
  const attempts = new Map(state.attempts.filter(item => item.sessionId === session.id).map(item => [item.id,item]));
  return session.items.map((ref,index) => {
    const revision = findRevision(state,ref);
    const attempt = attempts.get(session.responses[index]);
    if (!attempt && !session.skipped?.includes(index)) return '';
    const result = attempt ? badge(attempt.correct ? 'ตอบถูก' : 'ยังไม่ถูก',attempt.correct ? 'teal' : 'amber') : badge('ข้ามข้อนี้');
    return `<div class="history-answer"><div class="question-meta">${cloChip(revision.clo)}<span>ข้อ ${index + 1}</span>${result}</div>
      <p class="question-stem"${firstMiss === index ? ' tabindex="-1" data-first-missed' : ''}>${esc(revision.stem)}</p>
      ${attempt ? `<p><strong>คำตอบที่เลือก</strong> ${letter(attempt.answer)}. ${esc(revision.choices[attempt.answer])}</p>` : ''}
      <p><strong>คำตอบที่ถูก</strong> ${letter(revision.answer)}. ${esc(revision.choices[revision.answer])}</p><p>${esc(revision.rationale)}</p>${olderRevision(revision)}</div>`;
  }).join('');
}

function resultView(state,closed) {
  const stats = mastery(state,[DEMO_STUDENT]);
  const score = sessionStats(state,closed);
  const next = recommend(state,DEMO_STUDENT);
  const total = closed.items.length;
  const completedAll = !closed.endedEarly && total > 0 && score.assessed === total;
  const title = completedAll ? 'ส่งคำตอบครบทุกข้อแล้ว' : closed.endedEarly ? 'หยุดฝึกกลางชุด' : 'จบชุดฝึกแล้ว';
  const incorrect = new Set(state.attempts.filter(item => item.sessionId === closed.id && !item.correct).map(item => item.id));
  const firstMiss = closed.items.findIndex((_,index) => incorrect.has(closed.responses[index]));
  return `<section class="result-card${completedAll ? ' celebrated' : ''}"><div class="result-content">
    <h2>${title}</h2>
    ${completedAll ? (score.correct ? '<p>ขอบคุณที่ตั้งใจฝึกทีละข้อ</p>' : '<p>ลองอ่านคำอธิบายก่อนฝึกครั้งต่อไป</p>')
      : `<p>ส่งคำตอบ ${score.assessed}/${total} ข้อ${score.skipped ? ' · ข้าม ' + score.skipped + ' ข้อ' : ''}</p>`}
    <dl class="result-facts"><div><dt>ผลการฝึกชุดนี้</dt><dd>${score.assessed ? `<strong>${pct(score.percent)}</strong><span>ถูก ${score.correct}/${score.assessed} ข้อ</span>`
    : '<span>ยังไม่มีคำตอบสำหรับประเมินผล</span><strong>N/A</strong>'}</dd></div>
    <div><dt>คะแนนความเข้าใจ (Mastery)</dt><dd><strong>${pct(stats.percent)}</strong>${stats.assessed ? `<span>ถูกล่าสุด ${stats.correct}/${stats.assessed} ข้อ</span>` : ''}
    <small>นับคำตอบล่าสุดของแต่ละข้อที่ประเมินแล้วในฉบับปัจจุบัน</small></dd></div></dl>
    <p class="result-recommend">${next.forCoverage ? 'ลองข้อที่ยังไม่ได้ประเมินในหัวข้อ' : 'หัวข้อที่แนะนำให้ฝึกคือ'} <strong>${esc(next.name)}</strong></p>
    <div class="actions">${firstMiss === -1 ? '' : button('ทบทวนข้อที่พลาด','review-mistake','btn secondary','down')}${routeLink('student','mastery','ดูผลการเรียน','btn primary','arrow')}${routeLink('student','practice','กลับไปฝึกโจทย์')}</div></div>
    ${completedAll ? subjectArt('celebration','celebration-art') : ''}</section>
    <section class="summary-review">${cardHead('ทบทวนคำตอบชุดนี้')}${notice()}
    ${historyAnswers(state,closed,firstMiss) || '<p class="muted">ชุดนี้ยังไม่มีข้อที่ส่งคำตอบหรือข้ามไว้</p>'}</section>`;
}

function studentPractice(state,resultId,finalFeedback) {
  const closed = state.sessions.find(item => item.id === resultId && item.studentId === DEMO_STUDENT && item.completedAt);
  const session = closed ?? currentSession(state,DEMO_STUDENT);
  const title = heading(practiceLabel(session?.mode,session?.clo));
  if (closed && !finalFeedback) return title + resultView(state,closed);
  if (!session) {
    const items = practiceItems(state,DEMO_STUDENT);
    const first = items[0];
    if (!first) return title + empty('ยังไม่มีโจทย์ให้ฝึก','โจทย์จะพร้อมฝึกเมื่ออาจารย์อนุมัติแล้ว');
    const revision = findRevision(state,first);
    return title + `<section class="live-practice"><div class="practice-intro"><div>
      ${cardHead('ลองอ่านข้อแรก',items.length + ' ข้อ · ทุก CLO')}${notice()}
      <div class="question-meta">${cloChip(revision.clo)}${priorBadge(first.prior)}</div></div>${subjectArt(findClo(revision.clo).art)}</div>
      <p class="question-stem">${esc(revision.stem)}</p><form data-form="preview" data-revision="${esc(first.revisionId)}">
      ${options(revision)}<div class="form-error" data-error role="alert"></div>
      <button class="btn primary" type="submit">เริ่มฝึกวันนี้ ${icon('arrow',17)}</button></form></section>`;
  }
  const ref = session.items[session.index];
  const revision = findRevision(state,ref);
  const attempt = state.attempts.find(item => item.id === session.responses[session.index]);
  if (closed && !attempt) return studentPractice(state,resultId,false);
  const atEnd = session.index === session.items.length - 1;
  const retry = !closed && session.mode && session.mode !== 'daily'
    ? button('เริ่มชุดฝึกวันนี้','start','btn secondary') : '';
  return title + `<section class="live-practice">
    <div class="practice-intro"><div><div class="question-meta">${cloChip(revision.clo)}${priorBadge(ref.prior)}</div>
    <h2 tabindex="-1" data-step>ข้อ ${session.index + 1} จาก ${session.items.length}</h2>
    <p class="muted">${progressText(session,session.items.length)}</p>${progressTrail(session,session.items.length)}</div>
    ${subjectArt(findClo(revision.clo).art)}</div>
    ${notice()}${olderRevision(revision)}<p id="live-stem" class="question-stem">${esc(revision.stem)}</p>
    <form data-form="answer" data-id="${esc(session.id)}" data-index="${session.index}" aria-labelledby="live-stem">${options(revision,attempt,session.selection)}
    ${attempt ? `<div class="answer-review" data-answer-review><div class="feedback ${attempt.correct ? 'teal' : 'amber'}" tabindex="-1" data-feedback><strong>
      ${icon(attempt.correct ? 'check' : 'info',20)}<span>${attempt.correct ? 'ตอบถูกต้อง' : 'ยังไม่ถูก · <span class="answer-key">เฉลยข้อ ' + letter(revision.answer) + '</span>'}</span>
      </strong><p>${esc(revision.rationale)}</p></div><div class="actions practice-actions">
      ${closed ? routeLink('student','practice/' + closed.id,'ดูสรุปผล','btn primary','arrow') : button('ข้อถัดไป','advance','btn primary','arrow',session.id + ':' + session.index)}
      ${routeLink('student','journey','ดูเส้นทางการเรียนรู้','btn quiet')}${retry}</div></div>` :
      `<div class="form-error" data-error role="alert"></div><div class="actions practice-actions"><button class="btn primary" type="submit">ส่งคำตอบ</button>
      ${button(atEnd ? 'ข้ามข้อนี้และดูสรุปผล' : 'ข้ามข้อนี้','skip','btn secondary','',session.id + ':' + session.index)}
      ${routeLink('student','journey','พักไว้แล้วดูเส้นทาง','btn quiet')}${retry}</div>`}</form></section>`;
}

return { practiceLabel, progressText, progressTrail, setScore, historyAnswers, studentPractice };
})();
const module11 = (() => {
const { CLOS, COURSE, COURSE_CODE, DEMO_STUDENT, THRESHOLDS, studentName } = module1;
const { currentSession, mastery, practiceItems, recommend } = module3;
const { historyAnswers, practiceLabel, progressText, progressTrail, setScore } = module12;
const { badge, button, cardHead, cloChip, demoStudent, empty, esc, formatDate, heading, icon, masteryBadge, pct, routeLink, subjectArt } = module10;





const campusDay = new Intl.DateTimeFormat('en-CA', {
  year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Bangkok'
});

function dailyProgress(state,active,nextLength,now = new Date()) {
  const latest = active ?? state.sessions.filter(session =>
    session.studentId === DEMO_STUDENT && Number.isFinite(Date.parse(session.completedAt))
    && campusDay.format(new Date(session.completedAt)) === campusDay.format(now)
  ).reverse().sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))[0];
  return {
    session: latest,
    total: latest?.items.length ?? nextLength,
    answered: latest ? Object.keys(latest.responses).length : 0
  };
}

function overallCard(stats) {
  const value = stats.percent ?? 0;
  const display = pct(stats.percent,'—');
  return `<section class="overall-card">${cardHead('คะแนนความเข้าใจ (Mastery)','จากข้อสอบฉบับปัจจุบัน')}
    <div class="overall-body"><div class="donut"><svg aria-hidden="true" viewBox="0 0 120 120"><circle cx="60" cy="60" r="51" fill="none" stroke="var(--track)" stroke-width="8"/>
    ${value > 0 ? `<circle cx="60" cy="60" r="51" fill="none" stroke="var(--teal)" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="${value} 100" transform="rotate(-90 60 60)"/>` : ''}
    </svg><div><strong class="metric${display.length >= 6 ? ' metric-wide' : ''}">${display}</strong><span>${stats.percent === null ? 'ยังไม่ประเมิน' : 'คะแนนรวม'}</span></div></div>
    <div class="overall-detail">${masteryBadge(stats.percent)}<p>ตอบถูก <strong>${stats.correct} / ${stats.assessed}</strong> ข้อ</p>
    <small>ความครอบคลุมการประเมิน ${stats.assessed} / ${stats.available} ข้อ</small><small>ส่งคำตอบทั้งหมด ${stats.attempts} ครั้ง</small></div></div></section>`;
}

function outcomeTrack(clo) {
  return `<div class="outcome-track" aria-hidden="true"><span class="${clo.color}" style="width:${clo.percent ?? 0}%"></span></div>`;
}

function outcomeBars(stats) {
  return `<div class="outcome-bars">${stats.byClo.map(clo =>
    `<div class="outcome"><div class="outcome-head"><strong>${esc(clo.id)} · ${esc(clo.name)}</strong><strong>${pct(clo.percent)}</strong></div>
    ${outcomeTrack(clo)}<small>ตอบถูก ${clo.correct} / ${clo.assessed} · ประเมินแล้ว ${clo.assessed} / ${clo.available} ข้อ</small></div>`
  ).join('')}</div>`;
}

function topicCards(stats,focus) {
  return `<div class="topic-grid">${stats.byClo.map(clo => `<article class="topic-card surface-${clo.color}">
    <div class="topic-copy"><div class="topic-meta">${cloChip(clo.id)}${clo.id === focus.id ? badge('แนะนำให้ฝึก','recommend') : ''}</div>
    <h3>${esc(clo.name)}</h3><p>${esc(clo.focus)}</p></div>${subjectArt(clo.art,'topic-art')}
    ${button('ฝึกหัวข้อนี้','start-clo','btn secondary topic-action','arrow',clo.id)}</article>`).join('')}</div>`;
}

function studentDashboard(state) {
  const student = demoStudent(state);
  const active = currentSession(state,DEMO_STUDENT);
  const stats = mastery(state,[DEMO_STUDENT]);
  const items = practiceItems(state,DEMO_STUDENT);
  const next = recommend(state,DEMO_STUDENT);
  const tally = dailyProgress(state,active,items.length);
  const size = active?.items.length ?? items.length;
  const reason = next.forCoverage ? 'ลองข้อที่ยังไม่ได้ประเมินในหัวข้อแนะนำ' :
    next.percent === null ? 'เริ่มจากหัวข้อที่ยังไม่เคยทำ' : 'ลองหัวข้อที่มีป้ายแนะนำ';
  const finishedToday = !active && tally.session?.completedAt && !tally.session.endedEarly;
  const action = active ? routeLink('student','practice','ฝึกต่อ','btn primary hero-action','arrow')
    : items.length ? button(finishedToday ? 'ฝึกอีกชุด' : 'เริ่มฝึกวันนี้','start','btn primary hero-action','arrow') : '';
  const progress = tally.total ? progressText(tally.session,tally.total) : 'เมื่อมีโจทย์ใหม่ จะเริ่มฝึกได้ที่นี่';
  const newSet = finishedToday ? 'พร้อมฝึกต่ออีก ' : 'ฝึกเภสัชบำบัด ';
  const resume = active && (Object.hasOwn(active.responses,active.index) ? 'กลับไปดูคำอธิบายข้อที่ ' : 'ทำต่อจากข้อที่ ') + (active.index + 1);
  return `<section class="campus-hero"><div class="hero-inner container">
    <div class="hero-copy"><p class="course-line">${esc(COURSE_CODE)} <span>·</span> ${esc(COURSE)}</p>
    <p class="greeting">สวัสดี ${esc(studentName(student))}</p><h1>เข้าใจมากขึ้น<br><span>ทีละข้อ</span></h1>
    <p class="hero-descrip">${active ? resume : size ? newSet + size + ' ข้อ พร้อมคำอธิบายทุกข้อ' : 'โจทย์จะพร้อมฝึกเมื่ออาจารย์อนุมัติแล้ว'}</p>
    ${action}</div><div class="hero-visual"><span class="sky-spark" aria-hidden="true">✦</span>
    <img width="1706" height="922" src="./campus.webp" alt="นักศึกษาเภสัชศาสตร์กับนากใส่แว่นอ่านหนังสือในสวนมหาวิทยาลัย">
    </div></div></section>
    <section class="today-strip container" aria-labelledby="today-heading"><div><h2 id="today-heading">ก้าวเล็ก ๆ วันนี้</h2>
    <p>${progress}</p></div>${progressTrail(tally.session,tally.total)}</section>
    <section class="topic-section container" aria-labelledby="topics-heading"><div class="section-lead"><h2 id="topics-heading">เลือกหัวข้อที่อยากฝึก</h2>
    <p>${reason}</p></div>${topicCards(stats,next)}</section>
    <section class="dashboard-insights container" aria-label="ผลการเรียนโดยรวม">${overallCard(stats)}
    <div>${cardHead('ความเข้าใจราย CLO','',routeLink('student','mastery','ดูผลการเรียน','btn quiet','chevron'))}${outcomeBars(stats)}</div></section>`;
}

function studentJourney(state) {
  const sessions = state.sessions.filter(item => item.studentId === DEMO_STUDENT).reverse();
  const sampleSets = new Set(state.attempts.filter(item => item.dataOrigin === 'SEED').map(item => item.sessionId));
  return heading('เส้นทางการเรียนรู้','กลับไปทบทวนคำตอบ แล้วค่อย ๆ ต่อจากสิ่งที่เข้าใจแล้ว') +
    `<section class="journey-review"><div>${cardHead('ทบทวนจากข้อที่เคยตอบ','เลือกได้จากข้อสอบฉบับปัจจุบันที่เคยลองทำ')}</div>
      <form class="actions" data-form="review-practice"><label><span class="sr-only">เลือกหัวข้อที่จะทบทวน</span><select name="clo"><option value="">ทุกหัวข้อ</option>
      ${CLOS.map(clo => `<option value="${esc(clo.id)}">${esc(clo.id + ' · ' + clo.name)}</option>`).join('')}</select></label>
      <button class="btn primary" type="submit">เริ่มทบทวน</button><div class="form-error" data-error role="alert"></div></form></section>
    <section class="journey-history">${cardHead('บันทึกการฝึก',sessions.length + ' ชุด')}
      ${sessions.length ? `<div class="history-list">${sessions.map(session => {
        const label = session.endedEarly ? 'จบก่อนครบ' : session.completedAt ? 'จบชุดแล้ว' : 'ฝึกอยู่';
        return `<details class="history-item" id="history-${esc(session.id)}"><summary><span class="tile ${session.completedAt ? 'teal' : 'blue'}">
          ${icon(session.completedAt ? 'check' : 'clock',19)}</span><span class="history-title"><strong>${esc(practiceLabel(session.mode,session.clo))}</strong>
          <small>${sampleSets.has(session.id) ? 'ตัวอย่าง' : 'ชุดที่คุณลองทำ'} · <time datetime="${esc(session.startedAt)}">${formatDate(session.startedAt)}</time> · ส่ง ${Object.keys(session.responses).length} / ${session.items.length} ข้อ</small></span>
          ${badge(label,session.endedEarly ? 'amber' : session.completedAt ? 'teal' : 'blue')}<span class="history-chevron">${icon('down',17)}</span></summary>
          <div class="history-details">${session.completedAt ? `<p class="history-score">${setScore(state,session)}</p>${routeLink('student','practice/' + session.id,'ดูสรุปผล')}`
            : routeLink('student','practice','ฝึกต่อ','btn primary','arrow')}
          ${historyAnswers(state,session) || '<p class="muted">ชุดนี้ยังไม่มีข้อที่ส่งคำตอบหรือข้ามไว้</p>'}</div></details>`;
      }).join('')}</div>` : empty('ยังไม่มีบันทึกการฝึก','เมื่อเริ่มทำโจทย์ ชุดฝึกจะปรากฏที่นี่',routeLink('student','practice','ไปฝึกทำโจทย์','btn primary'))}</section>`;
}

function studentMastery(state) {
  const stats = mastery(state,[DEMO_STUDENT]);
  const next = recommend(state,DEMO_STUDENT);
  return heading('ผลการเรียน','ดูภาพรวมของสิ่งที่เข้าใจและเลือกหัวข้อที่จะฝึกต่อ') +
    `<div class="mastery-grid">${overallCard(stats)}<section class="mastery-method">${cardHead('คะแนนนี้มาจากอะไร')}
    <p>นับคำตอบล่าสุดของแต่ละข้อในฉบับปัจจุบัน ความครอบคลุมบอกว่าประเมินไปกี่ข้อ ส่วนจำนวนครั้งรวมการตอบซ้ำและข้อสอบฉบับก่อนหน้า</p>
    <div class="legend">${badge('ต่ำกว่า ' + THRESHOLDS.developing + '% · ลองฝึกเพิ่ม','amber')}${badge(THRESHOLDS.developing + ' ถึงต่ำกว่า ' + THRESHOLDS.proficient + '% · กำลังพัฒนา','blue')}${badge(THRESHOLDS.proficient + '% ขึ้นไป · เข้าใจดี','teal')}</div>
    <p class="simulation-caption">เกณฑ์สำหรับข้อมูลจำลอง</p></section></div>
    <section class="mastery-subjects">${cardHead('ความเข้าใจราย CLO')}<div class="mastery-outcomes">${stats.byClo.map(clo => 
      `<article class="mastery-outcome surface-${clo.color}"><div class="outcome-cover">${subjectArt(clo.art)}<div><div class="topic-meta">
      ${cloChip(clo.id)}${clo.id === next.id ? badge(next.forCoverage ? 'ลองข้อที่ยังไม่เคยทำ' : 'แนะนำให้ฝึก','recommend') : ''}</div><h3>${esc(clo.name)}</h3></div></div>
      <div class="mastery-score"><strong class="metric">${pct(clo.percent,'—')}</strong>${masteryBadge(clo.percent)}</div>${outcomeTrack(clo)}
      <p>ตอบถูก ${clo.correct} / ${clo.assessed} · ประเมินแล้ว ${clo.assessed} / ${clo.available} ข้อ</p>
      ${button('ฝึกหัวข้อนี้','start-clo','btn secondary','arrow',clo.id)}</article>`).join('')}</div></section>`;
}

return { dailyProgress, studentDashboard, studentJourney, studentMastery };
})();
const module13 = (() => {
const { CLOS, SIM_AI, SIMULATION_NOTICE, studentName } = module1;
const { activeRevision, mastery, pendingQuestions, pendingRevision, rankedGaps } = module3;
const { badge, button, cardHead, cloChip, empty, esc, formatDate, heading, icon, letter, pct, routeLink, subjectArt } = module10;




const STATUS = { approved:'อนุมัติแล้ว',draft:'ฉบับร่าง',pending:'รอตรวจ',returned:'ส่งกลับแก้ไข',superseded:'ฉบับก่อนหน้า' };
const tones = { approved:'teal',draft:'neutral',pending:'amber',returned:'rose',superseded:'neutral' };
const statusBadge = status => badge(STATUS[status],tones[status]);
const aiLabel = 'ร่างจำลองจาก AI';
const sourceLabel = source => source === SIM_AI ? aiLabel : source === 'Faculty authored' ? 'อาจารย์สร้าง' : source;
const cohort = state => mastery(state,state.students.map(student => student.id));
const csvAction = () => button('ส่งออก CSV','csv','btn secondary','download');

function kpi(label,value,detail,glyph,tone = 'teal',action = '') {
  return `<article class="kpi surface-${tone}"><div class="kpi-head"><h2>${esc(label)}</h2><span class="tile ${tone}">${icon(glyph,19)}</span></div>
    <strong class="metric">${esc(value)}</strong><small>${esc(detail)}</small>${action}</article>`;
}

function cohortChart(stats) {
  const ticks = [100,75,50,25,0];
  return `<section class="card cohort-chart">${cardHead('คะแนนความเข้าใจราย CLO','นับคำตอบล่าสุดที่ประเมินแล้ว')}
    <div class="chart"><div class="chart-scale" aria-hidden="true">${ticks.map(tick => `<span style="--tick:${tick}%">${tick}%</span>`).join('')}</div>
    <div class="chart-plot"><div class="chart-grid" aria-hidden="true">${ticks.map(tick => `<span style="--tick:${tick}%"></span>`).join('')}</div>
    ${stats.byClo.map(clo => `<div class="chart-column" role="group" aria-label="${esc(clo.id + ' ' + clo.name + ' ' + pct(clo.percent) + ' ประเมินแล้ว ' + clo.assessed + ' จาก ' + clo.available + ' คู่')}">
      <div class="vertical-track"><div class="vertical-bar ${clo.color}" style="height:${clo.percent ?? 0}%"><span>${pct(clo.percent,'N/A')}</span></div></div>
      <div class="chart-label"><strong>${esc(clo.id)}</strong><small>ประเมินแล้ว <span>${clo.assessed}/${clo.available} คู่</span></small></div></div>`).join('')}</div></div></section>`;
}

function gapCard(stats) {
  return `<section class="card gaps-card">${cardHead('ช่องว่างการเรียนรู้','เลือกหัวข้อเพื่อดูข้อสอบที่อนุมัติแล้ว')}
    <ol class="gap-list">${rankedGaps(stats.byClo).map(clo => `<li><button type="button" class="gap-link" data-action="clo-bank" data-id="${esc(clo.id)}"
    aria-label="${esc('ดูข้อสอบ ' + clo.id + ' ' + clo.name + ' ที่อนุมัติแล้ว ช่องว่าง ' + pct(clo.gap))}">
    <span class="gap-heading"><strong>${esc(clo.name)}</strong><span class="gap-value">${pct(clo.gap)} ${icon('chevron',15)}</span></span>
    <span class="gap-track" aria-hidden="true"><span style="width:${clo.gap ?? 0}%"></span></span>
    <small>${esc(clo.id)} · ประเมินแล้ว ${clo.assessed} / ${clo.available} คู่</small></button></li>`).join('')}</ol></section>`;
}

function reviewCard(question,compact = false) {
  const draft = pendingRevision(question);
  return `<article class="${compact ? 'review-preview' : 'card review-item'}">
    <div class="question-meta">${cloChip(draft.clo)}${statusBadge(draft.status)}${draft.source === SIM_AI ? badge(aiLabel,'violet') : ''}
    <span>${esc(question.id)}${question.activeRevisionId ? ' · ฉบับแก้ไข' : ''}</span></div><h3>${esc(draft.title)}</h3>
    ${compact ? '' : `<p>${esc(draft.stem)}</p>`}<div class="actions">${button('ตรวจร่างข้อสอบ','review','btn secondary','arrow',question.id)}</div></article>`;
}

function facultyOverview(state) {
  const stats = cohort(state);
  const queue = pendingQuestions(state);
  const active = state.questions.filter(activeRevision).length;
  const tools = csvAction() + button('คืนค่าข้อมูลจำลอง','reset','btn secondary','reset');
  return heading('ภาพรวม','ดูผลของกลุ่มผู้เรียนจำลองและตรวจโจทย์ก่อนนำไปใช้ฝึก','<div class="overview-tools-desktop">' + tools + '</div>') +
    `<div class="kpi-grid">${kpi('คะแนนความเข้าใจของกลุ่ม',pct(stats.percent),'ตอบถูก ' + stats.correct + ' จาก ' + stats.assessed + ' คู่','mastery')}
    ${kpi('ผู้เรียนจำลอง',state.students.length,'หน้าของนักศึกษาใช้รหัส S01','users','blue')}
    ${kpi('ข้อสอบที่อนุมัติแล้ว',active,'เฉพาะฉบับที่ใช้ฝึกปัจจุบัน','book','violet')}
    ${kpi('รอตรวจ',queue.length,queue.length ? 'ฉบับที่ส่งมาตรวจ' : 'ตรวจครบแล้ว','queue','amber',
      queue.length ? button('ตรวจร่างถัดไป','review','btn secondary','',queue[0].id) : '')}</div>
    <p class="pair-definition">หนึ่งคู่คือผู้เรียนหนึ่งคนกับข้อสอบหนึ่งข้อ</p>
    <div class="faculty-grid">${gapCard(stats)}${cohortChart(stats)}</div>
    <section class="review-panel">${cardHead('ร่างที่รอตรวจ','',routeLink('faculty','queue','ดูรายการรอตรวจ','btn quiet','chevron'))}
    ${queue.length ? reviewCard(queue[0],true) : empty('ตรวจร่างครบแล้ว','เมื่อมีข้อสอบส่งมาตรวจ จะแสดงในรายการนี้')}</section>
    <div class="overview-tools-mobile">${tools}</div>`;
}

function facultyAnalytics(state) {
  const stats = cohort(state);
  return heading('วิเคราะห์ราย CLO','ดูผลรายหัวข้อและแยกคะแนนออกจากจำนวนครั้งที่ฝึก',csvAction()) +
    `<div class="kpi-grid analytics-kpis">${kpi('คะแนนความเข้าใจของกลุ่ม',pct(stats.percent),'ตอบถูก ' + stats.correct + ' จาก ' + stats.assessed + ' คู่','mastery')}
    ${kpi('ความครอบคลุมการประเมิน',stats.assessed,'จาก ' + stats.available + ' คู่ผู้เรียน–ข้อสอบที่ประเมินได้','users','blue')}
    ${kpi('จำนวนครั้งที่ส่งคำตอบ',stats.attempts,'รวมการตอบซ้ำและข้อสอบฉบับก่อนหน้า','practice','violet')}</div>
    <p class="pair-definition">หนึ่งคู่คือผู้เรียนหนึ่งคนกับข้อสอบหนึ่งข้อ</p>
    <div class="analytics-grid">${gapCard(stats)}${cohortChart(stats)}</div>
    <section class="card learners">${cardHead('ผลรายผู้เรียน','ใต้คะแนนเป็นจำนวนที่ตอบถูกเทียบกับจำนวนข้อที่ประเมินแล้ว')}
    <div class="data-header" aria-hidden="true"><span>ผู้เรียน</span><span>คะแนนรวม</span><span>CLO 1</span><span>CLO 2</span><span>CLO 3</span><span>ครั้งที่ส่ง</span></div>
    <div class="data-list" role="list">${state.students.map(student => {
      const result = mastery(state,[student.id]);
      return `<div class="data-row" role="listitem"><div class="learner-name"><span class="avatar" aria-hidden="true">${icon('user',20)}</span>
      <div><strong>${esc(studentName(student))}</strong><small>${esc(student.id)}</small></div></div>
      ${[['คะแนนรวม',result],...result.byClo.map(clo => [clo.id,clo])].map(([label,data]) => `<div class="data-cell"><span class="cell-label">${label}</span><strong>${pct(data.percent)}</strong><small>ตอบถูก ${data.correct} / ${data.assessed}</small></div>`).join('')}
      <div class="data-cell"><span class="cell-label">ครั้งที่ส่ง</span><strong>${result.attempts}</strong></div></div>`;
    }).join('')}</div></section>`;
}

function bankResults(state,filters) {
  const query = filters.search.trim().toLowerCase();
  const results = state.questions.flatMap(question => {
    const working = pendingRevision(question);
    const active = activeRevision(question);
    const revision = filters.status === 'approved' ? active : working || active;
    if (!revision || (filters.clo && revision.clo !== filters.clo) || (filters.status && revision.status !== filters.status)) return [];
    const searchText = [question.id,revision.title,revision.clo,revision.stem,revision.source,sourceLabel(revision.source)].join(' ').toLowerCase();
    return !query || searchText.includes(query) ? [{question,revision}] : [];
  }).reverse();
  return `<p class="results-count" role="status">${results.length} ข้อ</p>${results.length ? `<div class="bank-list">${results.map(({question,revision}) =>
    `<article class="bank-row"><div><div class="question-meta"><span class="question-id">${esc(question.id)}</span>
    ${cloChip(revision.clo)}${statusBadge(revision.status)}${question.activeRevisionId && pendingRevision(question) ? badge('มีฉบับที่ใช้ฝึกอยู่') : ''}
    ${revision.source === SIM_AI ? badge(aiLabel,'violet') : ''}</div><h3>${esc(revision.title)}</h3><p>${esc(revision.stem)}</p></div>
    <div class="actions">${pendingRevision(question)?.status === 'pending' ? button('ตรวจร่างข้อสอบ','review','btn secondary','',question.id)
      : button('แก้ไข','edit','btn secondary','edit',question.id)}</div></article>`
  ).join('')}</div>` : empty('ไม่พบข้อสอบที่ตรงกัน','ลองเปลี่ยนคำค้นหรือล้างตัวกรอง')}`;
}

function facultyBank(state,filters) {
  return heading('คลังข้อสอบ','สร้างและแก้โจทย์แบบเลือกคำตอบที่ดีที่สุดหนึ่งข้อ',button('สร้างข้อสอบ','new','btn primary','plus')) +
    `<section class="card bank"><div class="bank-toolbar"><div class="bank-filters">
    <label class="search-label"><span class="sr-only">ค้นข้อสอบ</span>${icon('search',18)}<input id="bank-search" type="search" placeholder="ค้นชื่อ รหัส หรือคำสำคัญ" value="${esc(filters.search)}"></label>
    <label><span class="sr-only">กรองตามหัวข้อ</span><select id="bank-clo"><option value="">ทุก CLO</option>
    ${CLOS.map(item => `<option value="${esc(item.id)}"${filters.clo === item.id ? ' selected' : ''}>${esc(item.id)}</option>`).join('')}</select></label>
    <label><span class="sr-only">กรองตามสถานะ</span><select id="bank-status"><option value="">ทุกสถานะ</option>
    ${Object.entries(STATUS).filter(([key]) => key !== 'superseded').map(([key,label]) => `<option value="${key}"${filters.status === key ? ' selected' : ''}>${label}</option>`).join('')}
    </select></label>${button('ล้างตัวกรอง','clear-filters','btn quiet')}</div>
    ${state.mockGenerated ? badge('เพิ่มร่างจำลองแล้ว','violet') : button('เพิ่มร่างจำลองจาก AI','mock','btn secondary','sparkle')}</div>
    <div id="bank-results">${bankResults(state,filters)}</div></section>`;
}

function facultyQueue(state) {
  const queue = pendingQuestions(state);
  return heading('ตรวจข้อสอบ','อ่านโจทย์ ตัวเลือก และเหตุผลก่อนอนุมัติให้ใช้ฝึก',routeLink('faculty','bank','ไปที่คลังข้อสอบ','btn secondary','chevron')) +
    (queue.length ? `<div class="queue-list">${queue.map(item => reviewCard(item)).join('')}</div>` :
      empty('ตรวจร่างครบแล้ว','ข้อสอบที่ส่งมาตรวจจากคลังจะแสดงที่นี่',routeLink('faculty','bank','ไปที่คลังข้อสอบ')));
}

function reviewBody(question) {
  const draft = pendingRevision(question);
  return `<p class="simulation-caption">${esc(SIMULATION_NOTICE)}</p><div class="question-meta">${cloChip(draft.clo)}${statusBadge(draft.status)}${badge(sourceLabel(draft.source),'violet')}
    <span>${esc(draft.id)} · ${formatDate(draft.updatedAt)}</span></div><p class="question-stem">${esc(draft.stem)}</p>
    <ol class="review-options" type="A">${draft.choices.map((choice,index) => `<li${draft.answer === index ? ' class="correct"' : ''}>${esc(choice)} ${draft.answer === index ? badge('คำตอบที่ถูก','teal') : ''}</li>`).join('')}</ol>
    <div class="feedback teal"><strong>คำตอบ ${letter(draft.answer)}</strong><p>${esc(draft.rationale)}</p></div>
    ${question.activeRevisionId ? '<p class="muted">เมื่ออนุมัติ ฉบับนี้จะใช้คำนวณคะแนนแทนฉบับเดิม ชุดที่เริ่มแล้วจะใช้โจทย์เดิมจนจบ</p>' : ''}
    <form data-form="return" data-id="${esc(question.id)}"><label class="field">ข้อเสนอแนะสำหรับการแก้ไข
    <textarea name="note" rows="2" maxlength="800" placeholder="ระบุจุดที่ควรปรับ"></textarea></label>
    <div class="form-error" data-error role="alert"></div><div class="actions">
    <button class="btn secondary" type="submit">ส่งกลับแก้ไข</button>${button('อนุมัติ','approve','btn primary','check',question.id)}</div></form>`;
}

function editorBody(question) {
  const revision = question && (pendingRevision(question) ?? activeRevision(question));
  const field = (label,name,max,rows = 0) => `<label class="field">${label}${rows
    ? `<textarea name="${name}" rows="${rows}" maxlength="${max}">${esc(revision?.[name])}</textarea>`
    : `<input name="${name}" maxlength="${max}" value="${esc(revision?.[name])}">`}</label>`;
  return `<p class="simulation-caption">${esc(SIMULATION_NOTICE)}</p>
    <p class="muted">ใช้ข้อมูลสมมติเท่านั้น งดใส่ข้อมูลส่วนตัวหรือข้อมูลผู้ป่วยจริง</p>
    ${question?.activeRevisionId ? '<p class="muted">การแก้ไขจะสร้างฉบับใหม่ ฉบับเดิมยังใช้ฝึกจนกว่าจะอนุมัติฉบับใหม่</p>' : ''}
    ${revision?.reviewNote ? `<div class="feedback amber"><strong>ข้อเสนอแนะจากผู้ตรวจ</strong><p>${esc(revision.reviewNote)}</p></div>` : ''}
    <form data-form="editor" data-id="${esc(question?.id)}">${field('ชื่อข้อสอบ','title',100)}
    <label class="field">ผลลัพธ์การเรียนรู้<select name="clo"><option value="">เลือก CLO</option>${CLOS.map(clo =>
    `<option value="${clo.id}"${revision?.clo === clo.id ? ' selected' : ''}>${esc(clo.id + ' · ' + clo.name)}</option>`).join('')}</select></label>
    ${field('โจทย์','stem',1200,4)}<fieldset class="editor-options"><legend>ตัวเลือกคำตอบ</legend><p class="muted">เลือกวงกลมข้างตัวเลือกที่ถูกต้อง</p>
    ${Array.from({length:5},(_,index) => `<div class="editor-option"><label class="answer-picker"><input type="radio" name="answer" value="${index}"${index === revision?.answer ? ' checked' : ''}>
    <span class="sr-only">กำหนดให้ข้อ ${letter(index)} ถูกต้อง</span></label><label class="field"><span>ตัวเลือก ${letter(index)}</span>
    <textarea name="option${index}" rows="2" maxlength="350">\n${esc(revision?.choices[index])}</textarea></label></div>`).join('')}</fieldset>
    ${field('คำอธิบายคำตอบ','rationale',1000,3)}<div class="form-error" data-error tabindex="-1"></div><div class="actions">
    <button class="btn secondary" name="mode" value="draft" type="submit">บันทึกฉบับร่าง</button><button class="btn primary" name="mode" value="pending" type="submit">ส่งตรวจ</button></div></form>`;
}

return { STATUS, facultyOverview, facultyAnalytics, bankResults, facultyBank, facultyQueue, reviewBody, editorBody };
})();
const module0 = (() => {
const { CLOS, DEMO_STUDENT, SIM_AI, STORAGE_KEY } = module1;
const { exportCsv } = module2;
const { openDemo } = module4;
const { advanceSession, currentSession, pendingQuestions, pendingRevision, practiceItems, reviewQuestion, saveQuestion, selectAnswer, skipQuestion, startSession, submitAnswer } = module3;
const { simulatedContent } = module6;
const { MENUS, button, esc, icon, shell } = module10;
const { studentDashboard, studentJourney, studentMastery } = module11;
const { practiceLabel, studentPractice } = module12;
const { bankResults, editorBody, facultyAnalytics, facultyBank, facultyOverview, facultyQueue, reviewBody } = module13;










const app = document.querySelector('#app');
const announcements = document.querySelector('#announcements');
const store = openDemo({
  getItem: key => window.localStorage.getItem(key),
  setItem: (key,value) => window.localStorage.setItem(key,value)
});
let snapshot = store.load();
let state = snapshot.state;
const emptyFilters = () => ({search:'',clo:'',status:''});
let filters = emptyFilters();
let route = parseRoute();
let activeDialog;
let toastTimer;
let externalUpdate = false;
let pendingMutations = 0;
const key = ({ role,page,id,feedback }) => [role,page,id,feedback ? 'feedback' : ''].filter(Boolean).join('/');

function parseRoute() {
  const [role,page,id,view] = location.hash.slice(1).split('/');
  if (!Object.hasOwn(MENUS,role) || !MENUS[role].some(item => item[0] === page)) return {role:'student',page:'dashboard'};
  return {role,page,id:page === 'practice' && /^P\d+$/.test(id ?? '') ? id : '',feedback:view === 'feedback'};
}

function render() {
  const views = {
    dashboard: () => studentDashboard(state), journey: () => studentJourney(state),
    practice: () => studentPractice(state,route.id,route.feedback), mastery: () => studentMastery(state),
    overview: () => facultyOverview(state), analytics: () => facultyAnalytics(state),
    bank: () => facultyBank(state,filters), queue: () => facultyQueue(state)
  };
  const view = views[route.page]();
  const content = route.page === 'dashboard' ? view : '<div class="container inner-page">' + view + '</div>';
  app.innerHTML = shell(route.role,route.page,content,pendingQuestions(state).length,snapshot.warning,
    snapshot.mode === 'recovery' ? button('ดาวน์โหลดข้อมูลสำรอง JSON','backup','btn secondary','download') : '',snapshot.mode);
  document.title = MENUS[route.role].find(item => item[0] === route.page)[1] + ' | MasteryOS · เดโมฝึกเภสัชบำบัด';
  updateTabNotice();
}

function updateTabNotice() {
  const pageNotice = document.querySelector('#tab-update');
  const dialogNotice = activeDialog?.dialog.open && activeDialog.dialog.querySelector('[data-tab-notice]');
  const notice = dialogNotice || pageNotice;
  if (pageNotice && dialogNotice) pageNotice.hidden = true;
  if (!notice) return;
  notice.hidden = !externalUpdate;
  if (!externalUpdate) return;
  const text = dialogNotice
    ? 'มีข้อมูลใหม่จากอีกแท็บ เก็บข้อความที่กรอกก่อนปิด แล้วเปลี่ยนหน้าเพื่อรับข้อมูลล่าสุด'
    : snapshot.mode === 'ready'
      ? 'มีข้อมูลใหม่จากอีกแท็บ เปลี่ยนหน้าในเมนูหรือโหลดหน้าใหม่เพื่อดูข้อมูลล่าสุด'
      : 'มีข้อมูลใหม่จากอีกแท็บ เก็บข้อมูลชั่วคราวที่ต้องการไว้ก่อนโหลดหน้าใหม่';
  if (notice.textContent !== text) notice.textContent = text;
}

function refreshOnNavigation() {
  if (activeDialog?.dialog.open || pendingMutations) return;
  const latest = store.refresh(snapshot);
  if (latest !== snapshot) {
    snapshot = latest;
    state = latest.state;
    externalUpdate = false;
  }
}

function focusAnswerReview() {
  const feedback = document.querySelector('[data-feedback]');
  if (!feedback) return;
  feedback.focus({preventScroll:true});
  if (!window.innerHeight) return;

  const primary = document.querySelector('[data-answer-review] .btn.primary');
  const bounds = feedback.getBoundingClientRect();
  const top = (window.visualViewport?.offsetTop ?? 0) + 12;
  const viewportBottom = (window.visualViewport?.offsetTop ?? 0) + (window.visualViewport?.height ?? window.innerHeight);
  const nav = window.matchMedia?.('(max-width: 850px)').matches ? document.querySelector('.navigation') : null;
  const bottom = Math.min(viewportBottom,nav?.getBoundingClientRect().top ?? viewportBottom) - 16;
  const end = primary?.getBoundingClientRect().bottom ?? bounds.bottom;
  const fits = end - bounds.top <= bottom - top;
  const offset = !fits || bounds.top < top ? bounds.top - top : Math.max(0,end - bottom);
  if (offset) window.scrollBy({top:offset,behavior:'instant'});
}

function focusMain() {
  document.querySelector('#main')?.focus({preventScroll:true});
  window.scrollTo(0,0);
}

function clearToast() {
  clearTimeout(toastTimer);
  document.querySelector('#toast')?.remove();
  announcements.textContent = '';
}

function setRouteHash(hash,method = 'pushState') {
  if (location.hash === hash) return;
  try { window.history[method](null,'',hash); }
  catch { location.hash = hash; }
}

function go(role,page,id = '',feedback = false,focus = '') {
  const next = {role,page,id,feedback};
  if (key(next) !== key(route)) {
    clearToast();
    refreshOnNavigation();
  }
  route = next;
  setRouteHash('#' + key(route));
  render();
  if (focus === '[data-feedback]') focusAnswerReview();
  else if (focus) {
    window.scrollTo(0,0);
    document.querySelector(focus)?.focus();
  } else focusMain();
}

async function mutate(change,options) {
  function commit() {
    const previous = snapshot;
    const result = store.commit(snapshot,change,options);
    const replaced = previous.raw !== result.snapshot.raw || previous.mode !== result.snapshot.mode;
    if (result.blocked && replaced && activeDialog?.dialog.open) {
      externalUpdate = true;
      updateTabNotice();
      throw Error('ยังไม่ได้บันทึก เพราะข้อมูลเปลี่ยนจากอีกแท็บ ข้อความที่กรอกยังอยู่');
    }
    snapshot = result.snapshot;
    state = snapshot.state;
    if (result.saved || (result.blocked && replaced)) externalUpdate = false;
    if (result.blocked) {
      if (replaced) render();
      throw Error(result.blocked);
    }
    return result;
  }
  pendingMutations++;
  let acquired = false;
  try {
    const locks = globalThis.navigator?.locks;
    if (!locks?.request) return commit();
    return await locks.request('masteryos-demo-write',() => {
      acquired = true;
      return commit();
    });
  } catch (error) {
    if (acquired || !globalThis.navigator?.locks?.request) throw error;
    return commit();
  } finally {
    pendingMutations--;
  }
}

function message(title, tone = 'teal') {
  clearToast();
  announcements.textContent = title;
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast ' + tone;
  toast.setAttribute('aria-hidden','true');
  toast.innerHTML = icon(tone === 'teal' ? 'check' : 'info',20) + '<span>' + esc(title) + '</span>';
  document.body.append(toast);
  toastTimer = setTimeout(() => toast.remove(),4500);
}

function showDialog(title, content, trigger, context = {}) {
  closeDialog();
  const dialog = document.createElement('dialog');
  dialog.className = 'modal';
  dialog.setAttribute('aria-labelledby','dialog-title');
  dialog.innerHTML = '<div class="modal-head"><div><h2 id="dialog-title">' + esc(title) +
    '</h2><p class="tab-notice" data-tab-notice role="status" hidden></p></div><button type="button" class="icon-button" aria-label="ปิดหน้าต่าง" data-action="close">' + icon('close') +
    '</button></div><div class="modal-body">' + content + '<p class="form-error" data-dialog-error role="alert"></p></div>';
  document.body.append(dialog);
  activeDialog = {dialog,...context};
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (activeDialog?.dialog !== dialog) return;
    activeDialog = null;
    updateTabNotice();
    if (trigger?.isConnected) trigger.focus();
  });
  dialog.showModal();
  updateTabNotice();
  dialog.querySelector('.icon-button').focus();
}

function closeDialog() {
  activeDialog?.dialog.close();
}

function showError(error, field) {
  const dialogError = activeDialog?.dialog.querySelector('[data-dialog-error]');
  const detail = /[\u0e00-\u0e7f]/.test(error.message) ? error.message : 'ทำรายการไม่สำเร็จ กรุณาลองอีกครั้ง';
  if (field?.isConnected !== false && field) field.textContent = detail;
  else if (dialogError) dialogError.textContent = detail;
  else message(detail,'rose');
}

function finishChange(result, savedText, temporaryText, origin = location.hash) {
  closeDialog();
  render();
  document.querySelector('#main')?.focus({preventScroll:true});
  if (location.hash === origin) message(result.saved ? savedText : temporaryText, result.saved ? 'teal' : 'rose');
}

async function requestPractice(options, trigger) {
  if (!practiceItems(state,DEMO_STUDENT,options).length) throw Error('ยังไม่มีโจทย์ที่เข้าเงื่อนไขของชุดฝึกนี้');
  const current = currentSession(state,DEMO_STUDENT);
  if (!current) return beginPractice(options);
  if ((current.mode ?? 'daily') === options.mode && (current.clo ?? '') === (options.clo ?? '')) {
    go('student','practice');
    return;
  }
  const label = practiceLabel(options.mode,options.clo);
  showDialog('มีชุดฝึกที่ยังทำไม่จบ', '<p class="muted">ทำชุดเดิมต่อได้ หรือจบชุดเดิมเพื่อเริ่ม “' + esc(label) + '” คำตอบที่ส่งแล้วจะยังอยู่ในประวัติ</p><div class="actions">' + button('ฝึกต่อ','resume','btn primary') +
    button('จบชุดเดิมและเริ่มใหม่','replace','btn secondary') + button('ยกเลิก','close','btn quiet') + '</div>',
    trigger,{replace:{...options,replaceId:current.id}});
}

async function beginPractice(options) {
  const origin = location.hash;
  const result = await mutate(draft => startSession(draft,DEMO_STUDENT,options));
  closeDialog();
  if (location.hash === origin) {
    go('student','practice','',false,'[data-step]');
  } else render();
  return result;
}

function download(body,type,filename) {
  const url = URL.createObjectURL(new Blob([body],{type}));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}

function confirmation(title, description, label, action, trigger, extra = '') {
  showDialog(title,'<p class="muted">' + esc(description) + '</p><div class="actions">' + extra +
    button('ยกเลิก','close','btn quiet') + button(label,action,action === 'confirm-reset' ? 'btn danger' : 'btn primary') + '</div>',trigger);
}

function matchingSession(draft,id,index) {
  const session = currentSession(draft,DEMO_STUDENT);
  return session?.id === id && session.index === Number(index) ? session : null;
}

function checkedRevision(draft,id,revisionId) {
  const item = draft.questions.find(question => question.id === id);
  if (!revisionId || !item || pendingRevision(item)?.id !== revisionId) throw Error('เปิดร่างฉบับปัจจุบันเพื่อตรวจก่อน');
  return item;
}

async function execute(action,target) {
  const origin = location.hash;
  const id = target.dataset.id;
  const question = id && state.questions.find(item => item.id === id);
  switch (action) {
    case 'close': closeDialog(); return;
    case 'resume': closeDialog(); go('student','practice'); return;
    case 'start': return requestPractice({mode:'daily'},target);
    case 'start-clo': return requestPractice({mode:'clo',clo:id},target);
    case 'replace': if (activeDialog?.replace) return beginPractice(activeDialog.replace); return;
    case 'advance':
    case 'skip': {
      const [sessionId,index] = id.split(':');
      const {result} = await mutate(draft => {
        const session = matchingSession(draft,sessionId,index);
        if (!session || !(action === 'skip' ? skipQuestion(session) : advanceSession(session))) return false;
        return session;
      });
      if (!result) return;
      if (result.completedAt && location.hash === origin) go('student','practice',result.id);
      else {
        render();
        if (location.hash === origin) document.querySelector('[data-step]')?.focus();
      }
      return;
    }
    case 'new':
    case 'edit':
      if (action === 'new' || (question && pendingRevision(question)?.status !== 'pending')) {
        showDialog(question ? 'แก้ไข ' + question.id : 'สร้างข้อสอบ',editorBody(question),target);
      }
      return;
    case 'review': {
      const revision = question && pendingRevision(question);
      if (revision?.status === 'pending') showDialog(revision.title,reviewBody(question),target,{reviewId:revision.id});
      return;
    }
    case 'approve': {
      const revisionId = activeDialog?.reviewId;
      const result = await mutate(draft => {
        checkedRevision(draft,id,revisionId);
        return reviewQuestion(draft,id,'approve');
      });
      finishChange(result,'อนุมัติข้อสอบแล้ว','อนุมัติข้อสอบสำหรับการใช้งานชั่วคราวแล้ว',origin);
      return;
    }
    case 'clo-bank':
      if (CLOS.some(clo => clo.id === id)) {
        filters = {search:'',clo:id,status:'approved'};
        go('faculty','bank');
      }
      return;
    case 'csv':
      download(exportCsv(state),'text/csv;charset=utf-8','masteryos-simulated-data.csv');
      return;
    case 'backup':
      try { download(store.backup(snapshot),'application/json','masteryos-demo-backup.json'); }
      catch { throw Error('ไม่มีข้อมูลสำรองที่อ่านได้'); }
      return;
    case 'reset':
      confirmation('คืนค่าข้อมูลจำลองหรือไม่?', 'ผลการฝึกและข้อสอบในเบราว์เซอร์จะกลับเป็นข้อมูลตั้งต้น ระบบจะเก็บสำเนาข้อมูลปัจจุบันไว้ก่อนคืนค่า',
        'คืนค่าข้อมูลจำลอง','confirm-reset',target,button('ดาวน์โหลดข้อมูลสำรอง JSON','backup','btn secondary','download'));
      return;
    case 'confirm-reset': {
      const result = await mutate(() => true,{reset:true});
      filters = emptyFilters();
      finishChange(result,'คืนค่าข้อมูลจำลองแล้ว','',origin);
      return;
    }
    case 'mock':
      confirmation('เพิ่มร่างจำลองจาก AI หรือไม่?', 'เพิ่มตัวอย่างที่เตรียมไว้ 3 ข้อ อาจารย์ต้องตรวจก่อนนำไปใช้ และไม่มีการส่งข้อมูลไปยัง AI',
        'เพิ่มฉบับร่าง 3 ข้อ','confirm-mock',target);
      return;
    case 'confirm-mock': {
      const result = await mutate(draft => {
        if (draft.mockGenerated) return false;
        for (const item of simulatedContent) saveQuestion(draft,{...item,source:SIM_AI});
        draft.mockGenerated = true;
        return true;
      });
      if (!result.result) return;
      filters = {search:'',clo:'',status:'draft'};
      finishChange(result,'เพิ่มร่างจำลอง 3 ข้อแล้ว','เพิ่มร่างจำลอง 3 ข้อสำหรับการใช้งานชั่วคราวแล้ว',origin);
      return;
    }
    case 'review-mistake': {
      const target = document.querySelector('[data-first-missed]');
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    case 'clear-filters':
      filters = emptyFilters();
      render();
      document.querySelector('#bank-search')?.focus();
  }
}

document.addEventListener('click', async event => {
  if (event.target.closest('.skip-link')) {
    event.preventDefault();
    document.querySelector('#main')?.focus();
    return;
  }
  const target = event.target.closest('[data-action]');
  if (!target || target.disabled) return;
  target.disabled = true;
  try { await execute(target.dataset.action,target); }
  catch (error) { showError(error); }
  finally { target.disabled = false; }
});

function updateBank(event) {
  const field = { 'bank-search':'search','bank-clo':'clo','bank-status':'status' }[event.target.id];
  if (!field) return;
  filters[field] = event.target.value;
  document.querySelector('#bank-results').innerHTML = bankResults(state,filters);
}
document.addEventListener('input', event => {
  if (event.target.id === 'bank-search') updateBank(event);
});
document.addEventListener('change', async event => {
  if (event.target.id !== 'bank-search') updateBank(event);
  const {form,name,value} = event.target;
  if (name !== 'choice' || form?.dataset.form !== 'answer') return;
  const {id,index} = form.dataset;
  const previous = snapshot.mode;
  try {
    await mutate(draft => selectAnswer(matchingSession(draft,id,index),Number(value)));
    if (snapshot.mode !== previous) render();
  } catch (error) { showError(error); }
});

document.addEventListener('submit', async event => {
  const form = event.target;
  const operation = form.dataset.form;
  const origin = location.hash;
  if (!operation) return;
  event.preventDefault();
  const field = form.querySelector('[data-error]');
  if (field) field.textContent = '';
  const data = new FormData(form);
  const value = name => String(data.get(name) ?? '');
  const index = name => value(name) === '' ? -1 : Number(value(name));
  try {
    if (operation === 'preview') {
      const preview = data.has('choice') ? {choice:index('choice'),revisionId:form.dataset.revision} : undefined;
      await requestPractice({mode:'daily',preview},event.submitter);
    }
    if (operation === 'review-practice') {
      await requestPractice({mode:'review',clo:value('clo') || undefined},event.submitter);
    }
    if (operation === 'answer') {
      const result = await mutate(draft => {
        const session = matchingSession(draft,form.dataset.id,form.dataset.index);
        if (!session || !submitAnswer(draft,session,index('choice'))) return false;
        return session;
      });
      if (!result.result) return;
      if (result.result.completedAt && location.hash === origin) go('student','practice',result.result.id,true,'[data-feedback]');
      else {
        render();
        if (location.hash === origin) focusAnswerReview();
      }
    }
    if (operation === 'editor') {
      const submit = event.submitter?.value === 'pending';
      const result = await mutate(draft => saveQuestion(draft,{
        title:value('title'),clo:value('clo'),stem:value('stem'),rationale:value('rationale'),
        answer:index('answer'),choices:Array.from({length:5},(_,i) => value('option' + i))
      },form.dataset.id,submit));
      filters = emptyFilters();
      finishChange(result,submit ? 'ส่งข้อสอบให้ตรวจแล้ว' : 'บันทึกฉบับร่างแล้ว',
        submit ? 'ส่งตรวจสำหรับการใช้งานชั่วคราวแล้ว' : 'เก็บฉบับร่างสำหรับการใช้งานชั่วคราวแล้ว',origin);
    }
    if (operation === 'return') {
      const revisionId = activeDialog?.reviewId;
      const result = await mutate(draft => {
        checkedRevision(draft,form.dataset.id,revisionId);
        return reviewQuestion(draft,form.dataset.id,'return',value('note'));
      });
      finishChange(result,'ส่งกลับพร้อมข้อเสนอแนะแล้ว','ส่งกลับแก้ไขสำหรับการใช้งานชั่วคราวแล้ว',origin);
    }
  } catch (error) {
    showError(error,field);
    if (operation === 'editor' && field?.isConnected) field.focus();
  }
});

document.addEventListener('focusin', event => {
  const main = event.target.closest('#main');
  if (!main || main === event.target || event.target.closest('[data-feedback], [data-first-missed]')
    || !window.matchMedia?.('(max-width: 850px)').matches) return;
  const target = event.target.closest('.choice') ?? event.target;
  const bar = document.querySelector('.navigation');
  if (bar && target.getBoundingClientRect().bottom > bar.getBoundingClientRect().top - 16) {
    target.scrollIntoView({ block:'end', inline:'nearest' });
  }
});

window.addEventListener('storage',event => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  if (event.storageArea && event.storageArea !== window.localStorage) return;
  if (event.newValue === snapshot.raw) return;
  externalUpdate = true;
  updateTabNotice();
});

window.addEventListener('hashchange', () => {
  const next = parseRoute();
  if (key(next) === key(route)) return;
  if (activeDialog?.dialog.open && externalUpdate) {
    setRouteHash('#' + key(route),'replaceState');
    return;
  }
  clearToast();
  closeDialog();
  refreshOnNavigation();
  route = next;
  render();
  if (route.feedback) focusAnswerReview();
  else focusMain();
});

render();
if (route.feedback) focusAnswerReview();

return {  };
})();
})();