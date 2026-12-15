(() => {
"use strict";
const module3 = (() => {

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
const module5 = (() => {

const QUESTION_SKILLS = [
  {id:'1',name:'เข้าใจหลักการ',description:'อธิบายหรือตีความแนวคิด',tone:'teal'},
  {id:'2',name:'นำความรู้ไปใช้',description:'ใช้กติกาในสถานการณ์',tone:'blue'},
  {id:'3',name:'วิเคราะห์และตัดสินใจ',description:'พิจารณาหลายเงื่อนไขหรือหลักฐานก่อนเลือก',tone:'violet'}
];
const UNCLASSIFIED_SKILL = {id:'unclassified',name:'ยังไม่จัดระดับ',tone:'neutral'};
const validSkill = value => QUESTION_SKILLS.some(skill => skill.id === value);
const skillOf = revision => validSkill(revision?.skillLevel) ? revision.skillLevel : UNCLASSIFIED_SKILL.id;
const skillInfo = value => QUESTION_SKILLS.find(skill => skill.id === value) ?? UNCLASSIFIED_SKILL;
const skillLabel = value => validSkill(value) ? 'ระดับ ' + value + ' · ' + skillInfo(value).name : UNCLASSIFIED_SKILL.name;

function matchesQuestionScope(revision,{clo,skillLevel} = {}) {
  return Boolean(revision && (!clo || revision.clo === clo) && (!skillLevel || skillOf(revision) === skillLevel));
}

const proposed = (skillLevel,reason) => ({skillLevel,skillSuggestion:{level:skillLevel,reason}});
const starter = [
  ['2','ประยุกต์หลักการแย่งจับตัวรับเพื่ออธิบายผลทดลอง'],
  ['1','เข้าใจความแตกต่างของผลตอบสนองสูงสุด'],
  ['2','คาดการณ์ผลจากการยับยั้งตัวขนส่ง'],
  ['3','วิเคราะห์การเปลี่ยนแปลงของสารตั้งต้นและผลิตภัณฑ์ร่วมกัน'],
  ['3','วิเคราะห์ผลทดลองเพื่อระบุตำแหน่งที่ถูกยับยั้ง'],
  ['1','เข้าใจหลักการผันกลับได้จากผลหลังล้างสาร'],
  ['1','จำแนกหลักการขนส่งแบบใช้พลังงาน'],
  ['3','เทียบผลระหว่างเซลล์ที่มีและไม่มีตัวรับ'],
  ['2','ประยุกต์หลักการป้อนกลับเพื่อคาดการณ์ผล'],
  ['1','เข้าใจความแตกต่างระหว่างการจับและกระตุ้นตัวรับ'],
  ['2','เลือกคำถามเพื่อแยกลักษณะอาการตามสถานการณ์'],
  ['2','ใช้กติกาบันทึกข้อมูลที่ไม่ตรงกัน'],
  ['2','ประเมินลำดับเวลาระหว่างการใช้สารกับการเกิดอาการ'],
  ['3','วิเคราะห์ลำดับเวลา ลักษณะอาการ และข้อจำกัดของหลักฐาน'],
  ['2','ประยุกต์กติกาปฏิกิริยาระหว่างสารกับข้อมูลที่พบ'],
  ['2','คำนวณและเปรียบเทียบผลกับเกณฑ์ที่กำหนด'],
  ['2','ประเมินผลตอบสนองตามเงื่อนไขของเป้าหมาย'],
  ['1','ระบุและเข้าใจอุปสรรคที่ปรากฏในสถานการณ์'],
  ['2','ประยุกต์หลักการตรวจสอบการใช้ซ้ำซ้อน'],
  ['2','ระบุข้อมูลที่ยังขาดตามเงื่อนไขการเลือก'],
  ['3','เปรียบเทียบทางเลือกตามเป้าหมายและข้อจำกัดหลายด้าน'],
  ['2','ใช้กติกาเมื่อไม่มีทางเลือกที่ผ่านเกณฑ์'],
  ['2','เลือกทางเลือกตามความต้องการที่ระบุชัดเจน'],
  ['2','ประยุกต์เงื่อนไขความเข้ากันได้ในการเลือก'],
  ['3','คัดกรองด้วยเงื่อนไขเวลาแล้วเปรียบเทียบภาระการติดตาม'],
  ['2','ปรับแผนตามผลตรวจและกติกาที่กำหนด'],
  ['2','เลือกแผนติดตามให้ครบตามเงื่อนไข'],
  ['3','ชั่งน้ำหนักข้อแลกเปลี่ยนและความต้องการของผู้รับบริการ'],
  ['2','ใช้หลัก Teach-back เพื่อเลือกคำถาม'],
  ['2','เลือกขั้นตอนประเมินซ้ำตามกติกา'],
  ['2','นำข้อจำกัดของหลักฐานที่ระบุไปใช้สรุปผล'],
  ['3','วิเคราะห์ผลทดลองควบคุมเพื่อระบุการพึ่งพาตัวถ่ายทอด'],
  ['3','เปรียบเทียบทางเลือกตามเป้าหมายและความเข้ากันได้']
];
const starterSkill = index => proposed(...starter[index]);
const simulated = [
  'ประยุกต์กติกาจัดการข้อมูลที่ขัดแย้งกัน',
  'คาดการณ์ผลจากการทำงานของเส้นทางคู่ขนาน',
  'ประยุกต์เงื่อนไขการพิจารณาทางเลือกหลังประเมินซ้ำ'
];
const templateSkill = index => proposed('2',simulated[index]);

return { QUESTION_SKILLS, UNCLASSIFIED_SKILL, validSkill, skillOf, skillInfo, skillLabel, matchesQuestionScope, starterSkill, templateSkill };
})();
const module4 = (() => {
const { CLOS, PRACTICE_SIZE, THRESHOLDS } = module3;
const { matchesQuestionScope, validSkill } = module5;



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

function learnerHistory(state, studentId) {
  const latest = latestAttempts(state, [studentId]);
  const questions = new Map(state.questions.map(question => [question.id, question]));
  return state.attempts.filter(attempt => attempt.studentId === studentId)
    .sort((a,b) => b.order - a.order)
    .flatMap(attempt => {
      const question = questions.get(attempt.questionId);
      const revision = question?.revisions.find(item => item.id === attempt.revisionId);
      if (!revision) return [];
      const standing = question.activeRevisionId !== revision.id ? 'retired'
        : latest.get(studentId + '/' + question.id) === attempt ? 'current' : 'repeat';
      return [{ attempt,revision,standing }];
    });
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
  const { mode = 'daily', clo, questionId, revisionId } = options;
  const sameRef = item => item.questionId === questionId && (!revisionId || item.revisionId === revisionId);
  if (mode === 'retry' && (!questionId || (!state.attempts.some(item => item.studentId === studentId && sameRef(item)) &&
    !(studentId === 'S01' && revisionId && state.savedQuestions?.some(sameRef))))) return [];
  const focus = clo ?? recommend(state, studentId).id;
  const latest = latestAttempts(state, [studentId]);
  const eligible = state.questions.flatMap(question => {
    const revision = activeRevision(question);
    if (!matchesQuestionScope(revision,options)) return [];
    if ((mode === 'level' || mode === 'retry') && revision.status !== 'approved') return [];
    if (mode === 'retry' && (question.id !== questionId || (revisionId && revision.id !== revisionId))) return [];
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
    ({ questionId, revisionId, prior: mode === 'retry' ? null : attempt ? (attempt.correct ? 'correct' : 'incorrect') : 'new' }));
}

function startSession(state, studentId, options = {}, now = new Date().toISOString()) {
  const { mode = 'daily', clo, replaceId, preview, skillLevel, questionId } = options;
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
    ...(mode === 'level' ? {skillLevel:skillLevel || ''} : mode === 'retry' ? {questionId} : {}),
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
  if (data.skillLevel !== undefined && data.skillLevel !== '' && !validSkill(data.skillLevel)) errors.push('เลือกระดับโจทย์จากรายการ');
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
  const previous = existing ?? activeRevision(question);
  const suggestion = previous?.skillSuggestion ?? data.skillSuggestion;
  const revision = {
    id, title: data.title.trim(), clo: data.clo, stem: data.stem.trim(),
    choices: data.choices.map(choice => choice.trim()), answer: data.answer, rationale: data.rationale.trim(),
    source: existing?.source ?? activeRevision(question)?.source ?? data.source ?? 'Faculty authored',
    skillLevel:data.skillLevel ?? previous?.skillLevel ?? '',
    ...(suggestion ? {skillSuggestion:{...suggestion}} : {}),
    dataOrigin: 'DEMO_INTERACTION', status: submit ? 'pending' : 'draft', approvalOrder: 0, updatedAt: now,
    reviewNote: submit ? '' : existing?.reviewNote ?? ''
  };
  if (existing) question.revisions[question.revisions.indexOf(existing)] = revision;
  else question.revisions.push(revision);
  question.workingRevisionId = id;
  return question;
}

function reviewQuestion(state, questionId, decision, note = '', now = new Date().toISOString(), {skillLevel} = {}) {
  const question = state.questions.find(item => item.id === questionId);
  const revision = question && pendingRevision(question);
  if (revision?.status !== 'pending') throw Error('ข้อสอบฉบับนี้ไม่ได้อยู่ในรายการรอตรวจแล้ว');
  if (decision === 'approve') {
    const chosen = skillLevel ?? revision.skillLevel;
    if (!validSkill(chosen)) throw Error('เลือกระดับโจทย์ก่อนอนุมัติ');
    const errors = validateQuestion({...revision,skillLevel:chosen});
    if (errors.length) throw Error(errors.join(' '));
    revision.skillLevel = chosen;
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


return { activeRevision, pendingRevision, findRevision, pendingQuestions, currentSession, latestAttempts, learnerHistory, mastery, recommend, rankedGaps, level, practiceItems, startSession, selectAnswer, sessionStats, submitAnswer, advanceSession, skipQuestion, validateQuestion, saveQuestion, reviewQuestion };
})();
const module6 = (() => {

/*
MinishLab / potion-multilingual-128M (Model2Vec). MIT, MinishLab contributors.
https://huggingface.co/minishlab/potion-multilingual-128M/tree/73908c3438cf03b6a01bcb9611d62b23d0726f08
PHARM 201 adaptation. Restricted Thai and English vocabulary. For each token,
store its unigram cost and the 12 precomputed dot products of its 256-dimensional
pretrained vector with normalized reference directions. Summation during inference
is linear and preserves the ranking of dot products for this vocabulary (subject to
12-bit rounding). Do not interpret the similarities as probabilities.
No retraining, learner records or teaching plans in this file.
MIT License

Copyright (c) 2024 Thomas van Dongen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const PLAN_PROFILES = [{"key": "transport", "clo": "CLO 1", "name": "การขนส่งผ่านเยื่อหุ้มเซลล์"}, {"key": "receptor", "clo": "CLO 1", "name": "การจับตัวรับและการตอบสนอง"}, {"key": "enzyme", "clo": "CLO 1", "name": "การเปลี่ยนสารและเอนไซม์"}, {"key": "signal", "clo": "CLO 1", "name": "การส่งสัญญาณในเซลล์"}, {"key": "timeline", "clo": "CLO 2", "name": "ลำดับเวลาและอาการ"}, {"key": "evidence", "clo": "CLO 2", "name": "การชั่งน้ำหนักหลักฐาน"}, {"key": "interpret", "clo": "CLO 2", "name": "การแปลผลข้อมูล"}, {"key": "cause", "clo": "CLO 2", "name": "ความสัมพันธ์กับเหตุและผล"}, {"key": "criteria", "clo": "CLO 3", "name": "การตัดสินใจตามเงื่อนไข"}, {"key": "compare", "clo": "CLO 3", "name": "การเปรียบเทียบทางเลือก"}, {"key": "goal", "clo": "CLO 3", "name": "การตั้งเป้าหมายและจัดลำดับทางเลือก"}, {"key": "monitor", "clo": "CLO 3", "name": "การเลือกแผนติดตามผล"}];
const PLAN_SCALE = 149;
const PLAN_VOCAB = `▁:GJfmfsfgfyfnfvfxfgfpfkfbfs
s:H7fCfXf1fJfOfgfhfkfXe7fWfL
▁a:Ipf5gCgNgBf2fvfzf-gBgAf4ft
a:IrfVfrfdfVf6fofjfTfofQfGfG
e:I6fwe_gSfcf4fsf3gGf8fyfvfg
i:JDgIfmf4f-ghfygOgcf7fcgNgX
▁i:Jdf3gEgBf9fsgAgSgCgJf6gRf-
t:JffqgegDf6gBgFgvgPf-ftf1f1
n:Jhf1gBgvfnf-gSfwf6fqfhfhfm
▁e:J_gSgMh1gUgEgSgcgcgZgHgZga
o:KCfufnfdgHfyfVf7fpgEfrfzf5
u:KHflfHfNfHedfNfVfffZfcflfO
▁o:KSf8gWgpgXgNgCgPgLgPgOgVgM
m:KZgJfvhAf2fwgLgDfwfVfRgLf9
r:KkfmgjgNf8gigSgUftfpfdf8f1
y:K6hBgrgpg3gOg-f9g0fqgKgcgq
d:LZfyf0gDf_f9f4f2f-ghgIgNgL
▁u:Lcfyf7f9ffftf7gOgDgYgvgUgT
▁v:LjgDf8fuf5gqgMgwgMgWfyfift
▁s:LpfDfnfxgBfkfTfofaflfffLfm
k:LrfUfofYflflf0fffqfOfHfjft
▁l:LsgigihZg5f2gjgbgng3gxgZf6
▁z:Ltf6glgAgAgMgKgdgMgRgVfmf0
▁d:LyfpgCf6gFfkf7fqfxgOgWfsf6
▁of:L1fsgFf7fnf1fifofxfOfgfkfW
▁y:L3gjgSg4gjfpgZgGghgogmg4gP
h:MCf8gSgmgMgaf2fxf3fof4fsfu
l:MIgngQhGhYgcgngJgngjgUgdgA
▁w:MMfsfafbflf8fqgQfxgff5gAgF
▁con:MSfqgDfvfvgAfpfdfxfvfqf5gA
z:MWfmgLghfee3fNe9fcftgWfbez
j:MWg3gqhAgmgWgZgJgXgyg_gugI
g:MZgSg3hFgXfxgXf6gMgFgkgMfb
ing:Mrgbf0gGf5gMgYgMgpgHf-ghgJ
c:M0gvhEhPhHf9hSgQhIgggxhMgh
p:M3hLgOgPgIfZfbfxftgZhGgUgg
b:M9gLgThBfvfvgjgegogwhEgYgJ
v:NPgpfugGf8frgNgHgdhAgXgify
▁m:NSgLfaf4fwfEfegcfDf3ejfugH
f:NhfhfTgFfpfFgIfogRgpgqglff
x:NifOgAf_f9fdflfufof9gGe4fh
w:NkgfgGhBgvfkgqgLgagkgXgxgb
▁k:NrfmgzgaggfjgUgrgygEf5flf0
▁c:NwgohKg4hFf_hjgphPgugTgfgg
co:N_egfVf1enemfhe7fef3fwe9ef
▁n:OJfsgJgsf1gQgigXgggSf5f9fy
ที่:OQftfugCfsfefnfNfcf1fsftff
▁g:ORgririggNfYgWhEgYfCfyfafe
▁t:Odf-gwgOgegMgMgogDgEfWf_gD
q:OkgjgBiFggfFhagJhvhrhahif7
▁b:Olg1hchthGgahthYhrh5hRgsgQ
▁p:Opg4gsgpgXfpfOf3gRfugCf0gj
▁x:O0fbfifpf8fyfWgKfPf5fvfEf1
ของ:O1f6gegugEgCfoflfhfLfMfWfO
▁h:O7hthBhxhRgsfwfygbgygKgRf5
ใน:PDflfpgMfqfwfnfxfjf9flf0fe
ine:PEgjgiiJf8flgcfPgvgRhBf-fM
และ:PEgNgdg6gKgJftf1gFgTfjftff
▁f:PGgBg6hRgPgQg7gzh7hihXhBfb
▁up:PHgrgWf3fqgGfigTf2f3gvf7hQ
ers:PLfgfvfcfYgCfXfhfTfBexfffA
tion:POg8hZhwhQhChLhchqgZgcgcg0
ist:PSgahmgff_f7gifpgbfqfpfmf-
▁และ:PXgYgNhpf_fefrfPgGgfgAghfk
ได้:PafugugagcgAgbgOgSf-gWfsfk
▁j:PfhSg6hjgufagYg0g0hXhWg6fz
▁r:PigWgyhLgtfphSfogch2hYhTg4
▁time:PkfYeueJfRj6fUfnfqgWf4gnhN
▁plan:Pmf8eNfBfmgdheesgekZk-pip-
เป็น:PogQhCh7gugIgSf_gvgXgphBgP
การ:PpgYg0ggghgYgZgAgJf-fmgIgc
ส:PqgBgDhXgGfhf8f8fdf-fSf_fh
น:P0gjhOiWgRg2hFgMgVfmfKfYfv
ให้:P0frgWgOgXgBf_fqf_gOgMgLgR
up:P0gdf4gMfrfmgKg5fsf9gigQgq
▁data:P1hRgIhLgyjUngjQjliLjMjfkN
มา:P4fcgQgJfsf0fkfkf5gFgIgjgS
ม:P-gUgQh7f9f-gNfyfCetelgEfi
ก:P_gGhBg4gif6gKfVgOfffpfNe9
มี:QDgQgeglf-gggmfggPfxgCfufu
นี้:QEfDfyfUfXf3ezfLePdneDdre1
ไป:QGfCfZegfngGfufefue1fHeyfg
ว่า:QGfrggg1fvfkgegUgxgcgsgFf5
ity:QGhyhwhrg7g2hRg-h1g8hDgsgd
ค:QIf8f4gNf-fugmgHf_f5fsf0fx
จาก:QLf_gIgyf8fzgKfxf_fpfgfgff
กับ:QLfwgzg-gEgrgkf7hCgGgggSgI
ง:QSgahLhjhKgPgSg3gpf7f4f0gJ
ด:QTgFhghNgrgLgugFgHf6fffkfq
ล:QTgugkhIhcg6g7f0gOgZf-gQf1
ade:QUfcfOfnfxfKfAeMfRfkfmeue0
▁best:QWfEf7eofJfkf_f7gIhwjChZgK
▁problem:QWhihkiTh9lJjrjilkiOjXiui8
▁test:QYithog7iqjhlAnUkihjjqftie
กัน:QYgLhMhBfwg0fxfqgRf4gkgagk
บ:QbfbhLgrfbgJf0f2fxfhfkexfZ
ย:Qeh9jejoiZhciNg-h6fvgGgWgL
แล้ว:Qffjgpf9f2hEghgOgYe4fMfZgW
จะ:QfgXhbg0g6hAgQgpgsgpgxgdgu
ๆ:QggGgugogjgYgNgOgagBgIgvgK
ต:Qgf1g8gigNf-gsgwf0fnfGgHfu
ไม่:QhfpfzfSfygwgWgMf7gNgCfXgB
ท:Qhf0gwg5gggjgcgWgGf5fif_gL
ดี:Qmf8grgEgsf8gOf2ggf1hMf0gZ
ป:QshAgff-gPfcfifjfvfSfnfNgF
▁trans:Qsk9hIkCoCgMdsjpdlgpfifAgg
ด้วย:QtgkhHiDgdhAgvgKh7hTgahEgX
ร:QvghhphUgqgUgnfqfwgHgCglgV
ว:Qxgmgbhvg6fqgngsgRf-fsgKf9
ตัว:QyhEipghhThagqg8gsf-gWflg4
ความ:QzgegdgagAg1gSgxgOfdf3gJgW
▁design:Q0eCenfAgHd0eOeTfDe9ggg5hg
ก็:Q1gJgwhLgxgqgYgcg6grg7gngZ
ทาง:Q2h3hHhHiNgzgmgjg7gVgbf4gN
▁แต่:Q3gthViLgihWg0g9iGg4hBg9gc
▁information:Q7f_fCgog4h1lagniIg2ivhSi3
่:Q_hQiFhXhWgVglg0glfgfnfsgH
ครับ:REhiirjnjAiBiHiHh-hVhChYhl
นั้น:REgAiJh6hgf9hcgphjgzhygtgY
▁ที่:REfqf9gMfxgLgIf4fqf1fkgFgB
ช:RFhHhljAhshGgnhZgQfqffgug1
อ:RHfxhVhIgFhUgAgjgbgFfufMf4
▁มี:RHffgGgAftg9g5gRgYgUgQgEgb
มาก:RJguhTglg-gKg0hGhAhjiYhrhB
คน:RLfMgPfnfXgjgjfRf4fUeXf2ft
น้ํา:RMj5fehfgog5exg-fLeIe-fQhK
อยู่:RMhPhnhGg7hdhQgdhBgngogtg3
ทํา:RNgNgOhIgagXgNgFgWgHgFg0hb
▁หรือ:RNg5hsi3hEhUgOgKhlidifiOgf
▁การ:RNgsh1hDg9h1hDhahQgggVgqhc
แบบ:ROgbhDg1gigUgtgpgkiHh5hHhK
อย่าง:ROftgyhYgKgFgcgFhRhXhWgufh
gon:RQhFi0iziHg-fgeCfOe2gEfMfN
▁transport:RRxrh8ijrVhWeshjgSehfZf6f1
งาน:RRhyfxiMiWhigbfsgFgBfQhYhG
ใจ:RTfwhGfUgDg4hVf6iLg_iOh8g1
พ:RUhqg1hUgifffngQgGgigVgphR
ห:RWgzhpi3hHgigNgLgbfpfPf4fp
ใช้:RWirhphwh9iug_hFhBgBhOgShn
หน้า:RXemgnfoe6g_f8fSfcfTfdhPg2
คุณ:RXgCgyhKgnf5gOgsgjgehEf6fo
ใหม่:RYgMgxhwg2fif5hHeffkgYfPgA
ผู้:RZgZg5hEgXgEfngAgTfrfBf3fo
หรือ:RagThHhng2hkgkgSg7hyhfgef8
ต่อ:RahwhwhghQhegzhGhGhBhdhKhS
▁ใน:RbgbgFgTgRg9f_gYgQgEfdfsf6
ไทย:Rbfwh9hugqhbhzhHhdhRfhhbhi
▁after:RcffgGgLgDhtgDg7gxgcgIgGgj
สําหรับ:RdgFg3hAgug2gig4g5g_gagLge
▁case:RdgIgmgJhIjhi1gtkOgagvghgq
▁causa:ReiWj3iYh4lrlNh3nlg_hxgGfy
▁โดย:RfgTgyiKg2gigSgihGgGf0gFgC
ศ:RfhQiTjhhmh0hahahjhJgIhFgg
เพื่อ:Rfg6heikhPgsg_gthghIgihdgY
เลย:Rff4gQfgf3gsfhgBgIgsgmgLgc
▁เป็น:RhgnhuighhhIhCgwhgg5huhqgj
ตาม:RhgFhCgjhAhSg2hag_hGg_hRhr
▁ๆ:Rjg7hThrgYg3g5gMhZgmguhIgy
ดู:RkgTgTftgKhOgShRgPfKgRfOgu
▁ซึ่ง:Rkh6h6kChqgYgmgYiCiQiAj5ha
หา:RmgCgkezfegcgOgVglg2g7f_g4
ร์:Rmgnipimg8gjh5gwgfgHgKgyf2
▁support:Rmgag6gVh_e2itggiKg9gyfTh_
▁q:Rnh1h-kljJe9ilikjljSiTiDgW
▁before:RnfafigdgOhJfvgogMhvhEhohE
เ:Rngbh9h5g2gng9gag8fzf8f9gU
บ้าน:RofGhDgcg1hCgAgnhTfkfxfNgy
้:RogPhrhqg9gjgxgzg3gGf_gggr
สินค้า:Roh7g8kNg9gkghfgfOfkfxfkfw
▁review:Rpe0eGgif8ftiwjYi-h_j3gZgH
นา:Rqg5iejWhCg3hriJhBgzgEe_f-
รับ:RqgViWf9iKgjgMhBgZfugIgBgF
จ:Rqh_idinhEhKhMhrhDgugzhXg1
ฟ:RrhVgzhOhFgAf-f2gggjgogRf1
อีก:RsfvgjgAfxf4gIgFgggTgjgPfd
ต้อง:RugThCgCgVgVgaf4gNgyg2gsgL
ขึ้น:Ruh1iLhogYhGg9iXhdf9gYglhO
พระ:RugMf-gSgagcgIhVf3f1e_gggh
ถึง:RvgJg5g2g0grgkg1gSgbf9hLg3
▁อ:RwgZjgkchig3gjhIhmh3gegehP
ทั้ง:Rxgaguh8hMflgXfigbh0hFhOgC
า:Rygeinh0hNgzgwgqgfgKgdf2gs
เรา:Ryh1iRjHg4gghIgehMg3g5hSg_
ะ:RygOiPicggf4hGgQg8gZfQgPgd
เข้า:RzgGgrfyhYg9fXgSgLhTg_hChU
▁process:RzjEgbiCi9iDgNhViaiHhsjAiB
ใหญ่:RzfqgoftfPf-gcf-fXf_fPgOeb
ออก:R0hFkmiOi3ieitichUg3gkfcg5
เงิน:R0fLg5e4hJgSiKh6hLhUh6gBhS
ตา:R2fphggZgBh1h9hKgAgmgOg-hF
ลง:R4gohLhZgdgKgohCgpgqgfgWgI
ในการ:R5hRiHifhOg4hshThdhUhBhkg_
▁ปี:R6f0gbhHfwiUgOfjgZg7d_gbf2
ภาพ:R6fagPgggwhVfSf2fNeleHeCfk
▁น:R7g2g9iQhGhQhKgIgmgbfYgGgb
โดย:R8f1hZhvgYhBhCgFhxgMf1gSfm
▁risk:R8iYi-e5g3iGiShdiajQpZgak6
บน:R8grg_hBhPhEgGhDgTgdfYffgm
รถ:R9iXgef5g-gzf3fLf0gFf4fVfH
เรื่อง:R9gagvgjg9jahDguiNgFgUhJhF
ผม:R-hWidi4huhphXgKiFhPhEhnhz
ที่มี:R-iPhHiWhFg4hygbirimh7h-gY
▁เพราะ:R_g6iIiahCg3hZhFiXhWiHhsgl
▁cost:SAgUd5e6fUdSgWkHgoiEmAhJhZ
▁ก:SAgVjNinhZhsgzgVhNfcfifkfe
กว่า:SAgmhYhahThHglhQgsgRgrg0f5
ยา:SBiOoSksiwklkohciXgSieh1h0
มัน:SBhaiRhmhRhghThAhUfZfjfJgW
ราคา:SCg_hMhVhKf7hZkshmi7j7hLh1
▁พ:SCg6gcgggLgdf5gXgMgOfegjhs
▁จาก:SDgXhSiSgkguiFg4i2ifhxhvf_
ไว้:SDgngwhQgehGgxgHgVhJg5h2hL
วัน:SDhrhWhSg3ihgagrgWgBfqf4gk
ก่อน:SDf7gegsgfgnf2gnf0gogJgzgj
▁individual:SEghf6f0fXiWisiMjyjJjoimiY
ลูก:SFgtiMgjh5iojEijh7fAfhezhE
ค่ะ:SFgwhoiugNhpiKiJhdg7gThqhl
ปี:SFgngkh3g1h2gRgvgghhe7iJhf
รา:SFgSjuhIgbhrhnf5gHfjgIfygK
ที่จะ:SFf0gmf1gagGgKgdg8hjhqhkhY
มือ:SHgmiGg4iBiRgif3gIgrghgUiW
ยัง:SIg5iKiGhcgohLg_hjgohOgpgL
ขาย:SJg4hlidiYgviDiKhghxh8h3g-
ไม่ได้:SLiRh_jZjbhZjKh0lQlZj8iSf8
ข้อมูล:SMhQhHiLh2jIlqjEi8g_htg3iw
เมือง:SMgPe-eWfNd_fNeCeKeDdneBdj
▁order:SNfmhJgqgciBgCfye6f3gEi1iq
▁product:SNi5iRoOjvezgVgge3gLhvgFhU
ข:SNg-iXhxhMhIhghAhPgRgghDhM
ซื้อ:SOgehui4hagFhchdhijKjsjLh3
▁ไม่:SPgIgqhpgYglhfg-hHhrg2gogL
สี:SPhRgEighfhkhDhbg8gAgtgjgo
เขา:SPf8h_hQgEgagigUgmfcfIfMfd
อาหาร:SQh5hlkfgRfghUe6gWhygKghf7
▁เพื่อ:SQhqhcjViDhGgzhUh5hwhVjRho
ถูก:SQg2h0gshEg7hJhqhbgRgzgJgt
ส่ง:SQkwjtjWoOhXg0idhkgFfggDgF
ระบบ:SRkAiujNkojahhh3h_jCkTi0jK
ริ:SRfwi2hagNg3hQgDfXfkgOgBf_
ประ:SRhjhqhzhih3f5hPhRgRhAgMha
ผ่าน:SShJg7hOh4gmgMhNg0hygwgmgy
หนึ่ง:STgchohJhQhHgQgugef-gDgagW
หลัง:STeqf1ffgUhdgPhogte3fLeygP
เมื่อ:SUf4gsg9gXhzgkgHgbgsgMgkgG
แต่:SUgAg0gvgNhGgZhVhNgdgsftfq
▁เมื่อ:SVgoh8jeh_irhVgiiKiLhsjFgn
ย์:SViUkOjsjAiDiZhbhzf4f-f0gX
ติ:SVgNh7hlg3gzhXhfgsftfxglgx
เล่น:SXfnjWfpiDhEfvg_f3fohOgfhF
เวลา:SXgcgGezgamIf4gMflgJfcfahl
สามารถ:SXhWhkhNhygEhEgMhjiCiBgpgs
ทุก:SXgIgVgVgzf-f7fyfugxf9gIgM
นิ:SXgAigjyh4hihEgugogegvhDgD
▁ได้:SXgfhNhRhzgqhkhFhkhIgvhLhC
คือ:SYgQh6iOhXgaf-gFgHgBg5hpgJ
์:SYiPjOj6iehphThKgcgOfsfTf8
▁ส:SYg1grjYith6gkgAgGg6gFhFgz
ลา:SYfzhUgnhZhuhLg0gygXhAflg3
เล:SZiPibjEikhOhOg5gjgWgohIgk
พา:SZiDhagbhJhTf8gWg_gXgqfLhB
วง:SahrhbhPhlhtgngCgbf4frfpgC
แห่ง:SahIhKh5hAgHglf0gAgDfAgIfx
สุด:SagJggf5flgWf8gBf5f2fif1f2
เด:SagdighsgphRfufggIeUgXgSgB
รัก:SchajhgyhNjAh2hPikfzgShRh9
▁ม:SchPg7ifhHgugrg6gegkfKg5hO
จริง:ScfuhnfygPg1kChShUfXf-fzgX
▁บาท:Scf6htf5ggflf2iqgUg7hpgDhM
นะ:SdhFjYjMhPh6iig9iLhtg0hpgh
สูง:SdhJgvfse2ffgLg8gFfnfaf3gh
ละ:SdgnhchUhJg1grhDg8hIg_gNgT
ออนไลน์:SefqfVeggBg2fQfnfEfafvejfd
วิ:SffWfkhCgRf1g3fpfygIgVfifu
กระ:SfgUiGhZg4f_ghfugdfwfcfifr
ติด:SfiCkeh1i2jmjBiNivhHhjhnim
หลาย:SfhjhDh1hgg4hnhLiwibjmishC
ฯ:Sgh4izioiAhziWhthWenemfqgn
เด็ก:SgfehBgkfugEh5gugXfIeggFgw
จัด:Sghlhmhchjhmgsf7hrihhljqid
เครื่อง:ShiyhqjEimiNgrg3gFgifyhfhR
ที:ShhliLi-iHhUhfgogzgYfdh7hQ
ซี:ShhligjLiugtidgzhlhBgJgYgE
เกิด:ShgzhLgwgnjdhkglhYg9g1hegO
อะไร:ShgShuhThLiFgQgthqfXf3glgC
off:SherhogFh5fthmhTg2g_hWf2ha
ฟรี:Shg_gohBh7fJgkgjfFgxgif2f9
▁มา:ShfohLf0f_gpfIfIftgBgagBg0
ถ:ShhpiFjLhZhMhwh7hEgagCg-gw
▁ของ:SigGgsgggcg9fpgDf0fIfifef-
รี:SigSg9gUgbfrgtf1fQf8gZfNfr
เท:SiixiTiuichpijhagfgogjhyiN
ลิ:SigyiOimhjhKhcgxgmhChBgTgT
เปิด:Sih0h8ivnigghSf9fhjEikgNhT
ซ:Sigeh4jXiIfsgTgAf8fifefcfc
เอ:SjhsjamliTg3hShPh2hfgagFgk
ต่างๆ:SjgxgmiAghgcgggViAhuiQhxgZ
ใส่:Sjh9gchrg_h6gfhegjhYgyhQh-
ขอ:SjfXfmf4gyfNhRgChtjAg4hpgl
ส่วน:SjhTg2hphAhfguhjhBgmgngZg9
▁record:Ske7iKfMgPlnnXlMg7fLemi2kR
เอา:SkiikNjti5iLieickli-jNizhg
ท่าน:SkgUgjhZg2ezgng8gUhuhwhBgR
▁คน:SkfIfyeAfChFfygMfud3dfeVf-
ดา:SkfRi3hMgBhWhpflgdgIfff8fu
เจ้า:SkgAhJg_hXhVf4hhgEfVevgZgl
น่า:Skgihbh_gQgxhCgkhKf1f6etfw
วา:SkfhgHfzfugmfKgafHf0f3elfx
กา:Skgsi7g5hOgVgif-gTgyhQfee5
ชีวิต:Skh2gAf7iNh-gUePfefHhSgvh9
▁level:Skg0fTfygcg7hmi7hHiWhni7iJ
นัก:SlfqhigrgXfOg5f0hBgjgOghfr
นํา:SljRicjFishbh6hrhlfSeyhGhj
สาว:SlgOfrgAgof3d6e5eFghfEgWg6
่ง:SlhsidiahxhChDh-hQftfifzgK
▁ราคา:Slh6hyiWhxgwhmkvhmjikwiMiS
ญ:Smi6i3j8iwhPiJh3iLgLgVhOgm
▁จ:SmjQi7iwiQhth4hKhng3frh6hT
ทอง:SmetiPhJg7flhIhAffhohygYh6
อร์:SmgbiZhchIgSgugle-fkfVene2
ชม:SohehthjighngRg_gxfQgUhEhp
ส์:SoiZjKlMidgriRgehcg5gXg7fz
เม:SohRiRhqgwf-gEfjf3fye6hPg5
▁ก็:SogfhDg_gUhEgegXhKgPgZgTf-
โอ:SofLhog9hbf0fSfiesf8fqd5fX
น้อย:SpfzfYfof5grf9iEfggIenegfs
สม:SpfpgUhVf3hniBhBgrejf0hpgN
อา:SqgdimichAgWgUgshEhDgKftfW
พร้อม:SqgLf4gkgnf_gLfbgGgrgog7hB
สวย:SqfbhWhDgqgAgmfOf_f-gehFhA
คู่:Srg1hAglhqizhtjBidgQhzgThO
เรียน:SrgvhihYhXiKhtiNgsgagihfil
ทําให้:Sri4jyk5iuigiYiVikg_h-hXhc
เพียง:SrgPg0hFgegNg4gkgjiohRgpgP
ค่า:SriPhtiBijgmhjmahSiCiug3iH
▁ให้:SrgTg_hBhqg2g5hhhShthMhMhO
รูป:SsfdgHhHgzf-f4gTfxgCfuftgc
▁แล้ว:SsgVipjMiAh7hliGigg7gUhwhG
ของคุณ:Ssf9gYgigOgjf-gIgUfdfgfaff
เอง:Ssgthkhlg1ftf8gqg0gagRgfhJ
กิน:SsfkiWiVfmhDg-g_gpgHgFgagJ
เสียง:Sth_jch4lqjBiKj4ilfvesf5hD
ชา:StgkiGhDgThWgVfdgFeafRfjgG
▁เรา:StgyhMhzhPglg4gjhMiWh8hThI
ุ:StgvhXhNhNfdhMgbgVgIgRfufp
ระดับ:SthGg1hlgjhvhZiahRh6hBiEhD
ทั้งหมด:SufWfvgafwgEgIfWfigafYfYfX
ธ:SugFhrhjhOhVhmhXgugPfTgzhx
▁สําหรับ:SugDg3hUg0hKgag-hChng2g3gk
เห็น:Sug9hJhOhKiGhzhKhff1fpg2gt
ร้าน:SufVflkphHe0hKe0fxidhgiOfr
เป:Svishti7hMfogFgihAfcftgifh
▁จะ:SvgdinhKhliQhTiKiOhaiPhuiP
เน:Svg9hGimgkgRhTgWf4gAf2gtgJ
กลาง:SvjRhuiRhXg3hghhfphWgzhlg9
รอ:SwgGgqfYgGhMgJgffggigGguhc
ผล:Swh9j6h-iYiHikkgi5fzhuhGi8
▁คุณ:Swf0gEhlgXfgfmgLgsgug6f_e-
เค:SxhSiykXiKhZiMgWhSf4e9gFft
ใคร:Sxe1hEgffvhIfvf7f0f3frhGgF
ทีม:SxhNhTgBgafvhpgahFfmgphLgg
สร้าง:SxgjgYiugkfbgYf9g2fFe4gQgT
กร:Sygfigixhmf0hQg1gre-fyf0fK
หลัก:Syhujch4h1hujyh2i_iriLjfix
รวม:SygshBg4gQh-gqhCgcgSgSgWgv
▁making:SzgTfzhJfqgHfxfnghgFgDhahP
จน:Szgsh1hugdhRimhAiYiZhvh4fj
สิ่ง:SzhmiIjLhGh6iLhWiWhbhRhBgR
เสีย:S0huhDhRhyfgfkhGg1gii0gTfy
แรง:S0lrkohoiYiAhXhjh5fmf3gJgJ
โม:S0h2h7hahqf1gNgFgGgAe7f_gY
ช่วย:S0gEhQhbhUhGidizhpgDhtg-iG
แม่:S0jghyhijRgShth_hKhEgLiOjD
ภายใน:S1g8grhAg0hHgcfqgDf1e8f-ff
ไฟ:S1kcijihjoiTgMgfhghBghfXfx
ณ:S1gVitizhHiDiZhHh0f-fbg1gh
▁คือ:S1g_jSj_iciAhwiaiZhIiBkbhj
สาย:S1iXhyhMkgjAhxgthGgVgdgOhv
ท์:S1iFj1jyidhLhvh-gif-fOfjgV
รู้:S1g6iuiKipi3jEiTgyeAf9fThT
เดิน:S1kOgtisjbiGhRgxiIhnhZhyh4
▁protein:S1meoeo-lndgjBipj7gRj5hDg7
คิด:S2gkhEf0hEg0i0h5ixg3ieh9h2
▁ถ้า:S2hGiehxhxj2iTjEjzj7jahoiQ
ตั้ง:S2gEhGhrgygwg5gogfgzfviPiR
▁effect:S2kjoajgjLmkjKmmmqfUixgxjl
แรก:S2g3i-j9jmingxhcgdhngHi3iI
พิ:S3f-hpgNgBg1fifQffgqgwgvhF
ผิว:S3jCkGk2hjjBifgKglgRgRjVho
ชอบ:S3fGh1gGgYhWgohKjRhIiYiwi4
บอก:S3fXhig4iRhYhzidhjfdgEfcgx
บาง:S3hDhvhWg5jAhmijjTiEiMgXhj
คา:S4gLiWifg3gziKgDhuhpgyguf2
▁ป:S4ieiSiMhvgfgTgZhsgHgDgMhV
มิ:S4gohYiDg5fxgRgUgDf8gDggf4
ทํางาน:S4jCf-imk7iCjOgZhYgSgkiyiT
เก:S4gtiPhug_gfiIgPhfgYgigwfk
▁พร้อม:S4gHgSgQgRgMghfXgcgegWhGhC
▁ผม:S5hlhLiYh7hEhRg7inhZgsg6hB
ไม่มี:S5gVglgphphFg7gogBhMfpeufT
ราช:S5fUjfgsf_hAicfWgufWfvgBfs
ด้าน:S5hehFhfhAg9hJg2hmgkg6gwgM
แสดง:S5hzirjgjhjIjIhYitfsekftgg
โ:S5h0jxjOh-g8g0grhohBhOhpiB
ธรรม:S6hzjTiviWh6l5kGj-gvgahNh_
นาย:S6gHg7g0iNhohPh8hhgUgVhJh2
รักษา:S6hJizhDhQjyjGiJhPfyhdjFki
เกี่ยวกับ:S6gDgbgvgXg3gkg_hUg5gygOgC
อยู่ใน:S6hsh-iLhghihZhGhBg-f_hFgU
ได้รับ:S6hAiUhfisg6iAhqiDgSglg_go
คํา:S6fyhvhbgmiShMhujEfsfqgZgH
เบ:S6g_hng-gGffgxfie5e3fgfUfh
▁action:S6mzo5iTlaj9hjfxlCgljXjDlu
ใบ:S7g0i1iyhqhQiygqiAgcgbhTgQ
▁บ:S7gWiTijgkg6iYhQg2g_h3gQgb
ชาย:S7hxk2jsi0ipiPh4jEhnhjgifj
บา:S8hKiKiqg9gKhtg5gKgnhae8fF
ชื่อ:S8fDgvhMgAjihwfZgBgKhBiphx
ระ:S8hIkTiHhChijhfihlhahSiFgs
โรค:S8jBkRieialukugtiigHhbi3hT
เพิ่ม:S8hxg3gsgugRgPjff2iLiUgvi6
▁ขาย:S9gzhLiLjBfwh8iCiAh1iChVgp
สอง:S9hzkeiXkLi0huiNilg3gigUgj
ข่าว:S9gUhTheg8irkFhahLfje5fthx
ต่าง:S9gCgphKgYhZg-iEg_guhXgVfo
ต้น:S-hpiUjYi9hChwhUiPgsgohwhF
คืน:S-glf2gHiSg5gEh4fngBgAetfz
ธุรกิจ:S-ilhtjOhPgokef7hdhzi7iigU
่า:S-iokrlRiygchohThmgugggZfz
เก็บ:S-ijhYiUg8ihhlhugLgWg2ini0
เลือก:S-fKfMfAelf9glgZgEmRnejEir
กําลัง:S_jxjBhTg9hhhWgBiJfqgRgYf4
▁ดู:S_gQgdgVg0hLg5hEhUgmhRf8gs
พบ:S_g3hdglgVirhjhMhpfZgGfwhL
วัด:TAgjfigIgVhXhdndgPeMdcfOiX
▁วัน:TAi2hfg_g5lnhThKgsgdfdglh4
อง:TAhfhriqhFhohxhWh-g2gngUgD
ต์:TAhbiniwhygyhWh0gogsfthFg8
โต:TAhCh8hQhRgNgtgufyfieYfxfO
▁นาย:TBgjfGhPhtfzfYfQhOhbgTijgx
▁management:TBjHhfgPg3h0hkichOf9gnjrlt
ต้องการ:TBgXgagEgDfqgfgXgjgtgTiPhW
ซา:TCgIkikSkWhSh1gxf9gXgleafO
เว:TChihThbhzhchYhKhIhAg1hchI
ทรง:TDhSgnh5hWgphRhHhNgwgQgsgt
จะมี:TDhFhegfg8ihg2hZiJhyiThnht
เพื่อน:TDghhBfPf1iHf-f-g4f1g3gWhX
สําคัญ:TDh8jti1hqiqi_iOirgJg_i-g8
▁เรื่อง:TEfwg2gMgwkXiRh7iofbgBgCgh
ไหน:TEgLhzhphog3gyhEgvhPhpg8g-
▁priorit:TEhwhoehgihkjfgziooHoduzos
ลี:TEgEg9hHhahnh0gsgwfwf3fOgF
เธอ:TEguh1hJhKhje8gxeufBdjgpgy
ตรง:TEgviihGiRhtjaiAiEjFhZh4iy
ology:TEjRi5jiiblmkOjckGfUgmgYiK
อื่น:TFhqhzjthQhaiMhOjRkPjCjdgr
จับ:TFh9mTg6h5iZh0h7htf3f2iIjT
กลุ่ม:TFiViMgsgqjPgzgLg8gfgYh5iD
ข้อ:TFgwhnhRg4iviehrjHiVhxgkhO
อุ:TFgKhChggSgIg1ggfNfqgQdmfK
ลูกค้า:TFfkfhgKgtfNhLf9f8g5g1ixhf
▁ด้วย:TFhChuhYg3gog7f1hkhDgjgrgD
โล:TFg0hAfwhTgjgYf4fSf5gKe3fb
โลก:TGgvhPiNi2h1hwgJhAgef5gAfq
ออกมา:TGhZitirhoiWikhQhNfqfSf1gs
เจ:TGkkkhkSitheg7g_gcg2fhh9gd
โรคสะเก็ดเงิน:TGhRhKjfiqishvhUhJh_hXkfje
▁ผู้:TGfSg_gzgSgjfggafyeYdhe9fo
ชุด:TGgog5gSgSibfZh4d6gigBhZjU
ดิ:TGg2iUitg_hhhlgbhbgdg6gFf_
ฉ:TGhaiTi9htf5hdhBg0f7fcgIgE
เปลี่ยน:TGixh-k6juhbgulcg6jCkQhaiH
เพราะ:TGg7i-iDhUhMhyhojVhshWgqf6
พื้นที่:TGiKexgDfphYgYgaf6hdgFiiid
▁signal:TGk5lwj_t8kmigkfi9gqiOgKjo
ชั้น:TGgegBf6f_hXhCgkgOf3f9fygg
▁เ:TGhwiciigqhJh0hNhHfkfvhBg0
เช:TGhffxhyg6gRgbfofqfbfRgWfo
ไม้:THhyjyjTh4hEhFfZg-fzgZgRfc
จึง:THfvhCg2gDgQgSgMhHgBf0fsfM
▁รับ:THgThvfshAgwgnhBf_f3f0f-gU
เร:THhvk8jNi-g0h_gnhGgih0hqgX
กรรม:THgahmgEhjhOgufyfsgof7f_f7
สุ:THhcjBkBjue6hrgdgpgofbgmfq
จังหวัด:TIhcfYg6fah6hAfXhBiugOiFfq
หัว:TIhlh1gri2hRgnfng7f8fxheh9
สาร:TIlyl_o2jglXjug_kBiLjiiWh0
▁รุ่น:TIgnfYhBgciAhFgdgTg9g6hpgu
โก:TIe3iUiRgLfPgHfNfle0fQe_eA
อ่าน:TIiaiBhqhJhuhfifhugrhZgug3
น้อง:TIg2h-hchEhIfYgnfkfndWhmgB
ตั้งแต่:TJfwhHh3gDipgEfugCfwflg6f_
ซิ:TJhajSj1jDgkhegqg0gvgvghfn
ราย:TJguiaiOg6idjDiqhmgkg5iNiU
รอบ:TJg3gNf2g9hGgAgzgEhbhigDg2
ขา:TJisiKhSh3iFheiKgzf3gEgHhZ
ื:TJhniliCh2hsh_hDhofyepf8fa
เต็ม:TJhOgJgegqf9gkgVfmhagghvhS
เว็บไซต์:TJfKfwgGf1fJhjfkhqhmiBgEg2
ห้อง:TKfKfogBgOg0gZfjfIhVe0hzfp
เต:TKhEhtgBhpgUgmhKfVfZfhgQgi
เดียว:TKgahbg7gkgvfehDfshmglfVf6
ใด:TKf0hMhPhIgWg2gwhLgSgNgfgI
ที่สุด:TKgshNgPgIg7gkg6gdgGf9gOf3
▁conditions:TKhfg1gehBkVjphPlCnmkShPhL
▁ข่าว:TKgHg7gYgRiMiZgEgXfPfPe2gx
ร่วม:TKh4iQh4hxhdgtgkh3hhiVhLhf
นี่:TLfoiFkOiVgih0gvhUfvfGgdfL
ประเทศ:TLgwhXhigShbg-g9gPgOfzgpgA
▁ค:TLflfigBf7gqgnfxf2fbenfMfy
พิเศษ:TLhbhJg3g3hXhIgPgYj4hXhohV
จิ:TLh9i4jQh0hPgMgIfwf8fPgdfD
▁example:TLiGiekhjPlplZkwmvkbk8kukm
ระหว่าง:TMhuh1iCheiig1hphnhihYhtgZ
ชาว:TMgtgajFfkftgWf2gafNdxhGel
อาจ:TMiji-jGh_iqh4h4jIg5hJf8gi
แค่:TMf0hrhRg7hOhphRg6iIgkgEgF
▁บริษัท:TMiNhpi7g8gjg4e3gwgfhXg3h7
วี:TNgRfWf0gNfyfafDe0gVfrdrfA
▁decide:TNexgLfJgYeYhghUi7mepHmohv
การศึกษา:TNhTg-gFgjiPhnh1g5hrg_iYi6
ล่าสุด:TNgThHgQf9hyf_g9fnewe9eFgT
▁ต:TNguhKgghHg_gygxe9eveLgvhU
ลาย:TNgThBiRhRhIgbhOgUgegngFgl
โค:TOfXf6gzfWf5iDfRgCg5f3fce7
้า:TOiZlnlZiTiHjFiKgtfXeserfp
เหมือน:TOgBgXhcgBhhgVhLhvhSggggfx
▁กับ:TOf_hihRgTgohRgdhYg0gKgwgN
เล็ก:TOgbg8hZhZgjgyhfgDgef2e-fK
กลับ:TOg_g0gUidgVgbhlhTeTgGd-fA
โน:TPgkiLiphihUiLiMgoghfmgNff
▁follow:TPglgcgSg9hugVhWgAhRgzhgj_
▁ส่วน:TPiQiLjchri_h2izjXiEhljjip
บ้าง:TPhKhjhbhGiUhOhfhzg-hHg8g8
ศึกษา:TPhbhlhbgSh6inikjRg-hnhqid
ป่า:TPj6injRiohYgIgIiXg_frfQgy
▁relevant:TQi0kFkdjCkKmOkuoykLlIlPjL
มีการ:TQh-iMiHhuicijhji7gygshCgs
เซ:TQiOiZjfjEgqg2hEf9g6hDiGg8
▁หาก:TQhhiEiriKiTiChvjGk9kVibhp
แค:TQgAiBiyguhZjygtiHgvf4hNf3
ตอน:TQhEiRhNh6jygCh7hkg9f-hgh5
มีความ:TQhmhhh-hIgzhahViZhOhPhogp
ฉัน:TQf7hIhRgDgcgGhWhoh9gpgNgM
▁interpret:TQj7lrnrm5iXktsJoXj5jLmgh2
จุด:TRg_g4gbg3gVhqgIh1iKhdiZhT
ปรสิต:TRfxhUhLgSgUhxgmgdfLfXf9f8
หมด:TRiPiSj3i2hCh6h5hOjViEibg3
เกม:TRgWkOhZjBhNgJgvhJf-gShLf0
ที่ดี:TRf5gKftgNf6hLgliKgriTghfy
แก่:TRjWgUjDh9gWiDg1iDidiDjxfS
ของเรา:TRhZg_h_gjgYg_gEgxhthwhnhG
▁ความ:TRhQhLhFf8ichGi2hVfLfxgXhI
ทา:TShMjHiLhUhxiGhfgpgfglhuiN
▁medical:TSiOjtg-gTlVpZgshYgwiKnBjs
โรงแรม:TSfVfffgfqfFhHfrfUgpfnhFfW
ชัย:TShNkRjbiphIjdgUjkgThYh5hB
ขนาด:TShJgvhLgDhUfpidgIhOhFgchJ
พร:TSg6g4g2gWf5gqg5gTg4gYhChY
ญี่ปุ่น:TShIfngmc7eJeKePbceaa7dkdY
ปลา:TThZgTh0hGfTfEgpfQfwfnehhB
ประมาณ:TTgzg7h1gHjZhBlDilhLhlhri1
ปาก:TTd0gxgKfghKhhf-iJeueWf9iE
▁เช่น:TTiYjRmkjIk-kFinoQmQmalqhN
ช่วง:TTh7hViChMkYhkjRiGinh2iTib
▁target:TTkFkmiRjzgcjDhRjvnSlduqrh
เข้ามา:TTfKggfGg6gEe8fef7g3hLhDgu
พอ:TTgWgQfYfDgZf0gRg_hwh0hnhb
ปรับ:TThJhxi-h-hNg4meiCjojYitlN
ควร:TTfbgZelfKiphMhWhYf_gtgGhG
นอน:TTgcheg0hIg_hXhbeNe6fZheh6
ัล:TUg3ibheiJgkggfyg0gegtfofy
ง่าย:TUhoiRjaiMg9h8hbiYhmhPg8h-
▁alternative:TUkIg-mdiRf9iPkYmBqSuOlWjI
อัน:TUf5iCjGgdgwgQgUhXgHfUe-f8
ิ:TVhLiYjfhchPh5iBhTgHf-gJge
คุณภาพ:TViCgChwg5gZinhzh4jIjzjHh8
เพิ่มเติม:TVhKgriQgXhRidjDiqkQjKh8hf
๋:TVgMjljjhafLggf5f1eAdqeHfL
ตก:TVfygQfogBh_g3i4gOetfMc5f0
ตอบ:TWhDjQiyi5g7h7ivjwhDh7gohV
พล:TWkKkQirjCghiDfQiVidhyiZhd
หนัง:TWhBhJgfiUhdinfOgvfYgBfcex
แ:TWhujhiyiMhZhuhVhxf3fjfRgI
ภ:TWi1iYhsgohagagZhTgYg8g7he
▁reason:TXkTl2mqjgjOoAjnrfkNlck6h6
ข้าง:TXgXhchFgohohPgthQgHgagLgt
บริการ:TXhPgIgxh_f_h4gmgghtiQiAiH
ปัญหา:TXhuhpjBhdkFjWkJkJhbjCiZjR
นาน:TXg_hfh2hDi5h3hKiIgrgjhBg_
ผ:TXiuipiAhihZhSiuhcggheguhC
ซึ่ง:TXhViejRhmgOhJhChphshJhzgL
โครงการ:TXihg_iJjFh5hah8hThThqnVn3
ไอ:TXhnlMj4imhji2hFixhvhDhZgn
เพ:TXhsh8hZgsf4gHgHg0gCfrhohe
เท่านั้น:TXgdh0iwh0gihxiWh1kSivhmg5
้น:TYhwjJjaiJh_jKiJg_gafkhIhY
ลอง:TYiOg5hPiOhmhujMh-idj1hoiT
ชิ:TYhehKhvhphogOfXgFgagBhcgh
ทาน:TYjjlTnXiZilkMjWh2figDgQg8
ษ:TYhiitkuhrgoh5gkhif-fshrgi
สด:TYkBiji4lojHhkg-ereod_fsh-
อาการ:TYjik2injcogjQjilUfbgJhNh2
ผ้า:TYiEgMiJhohGhIhKf9gigLgHfY
สวน:TYg8hAiKhEhRhPg0hZezfigahY
หนอน:TYgLh_hJg4gBh8gQf8e5fPfagI
แดง:TYjJkvivi6i5lDhXiDd1ePgqfG
▁ทําให้:TZgIg9hSg0hkgqg5h6g8hZhWhD
จํา:TZh-hUg9hPiygshEg-fufwg5hx
เรือ:TZlugyfhicgOeEfMfMedePezec
ี:TZhLjbjVhQh9hmhMhXfrfof_gG
สุขภาพ:TZjGiIjEgCjzlHf_fneahniQjH
ปา:TZhBfsgEfUfNekf0gLf1gHeUgh
กําหนด:TaiLiKivhpikh8jSipl5i_m2lc
็:TagsiIiChQgtiKiEhTgYgzhohl
ตัวเอง:TaiOiiiAhXiLg-gMjIiVh9iNhv
โร:TaghjRgfg1f8hOfdfJgRgkgae7
เดือน:Tai_g6iniuiFg5ihiWiwhYhrhm
พัฒนา:TbkdjRjjjahIjblDipfZgyi2k5
บี:Tbh1jtkEhDhGiJgrhYgNhMfhfs
มอง:Tbghgbf0glhZg6gvhuhQhshVhF
▁งาน:TbhvgLhUioiNgxhHgZgDfug1if
เริ่ม:TbghgsguiUiugEgpgrhshThag-
มหา:Tbflg9gqfXfyfBgMfkeXeegbfR
อยาก:TbgOgCfugQgDfqgCgwhshAinh6
บอล:TciDhGg2gqgJhUhfgHf7gWgthI
▁ณ:TchSiDkXhYh4higAhAhddfhFgH
ต่อไป:TcgkhigPhihsgThUhCgpgegThV
อื่นๆ:Tcg_gkhmgHhTg1gnhchVhEgKgB
อย:TchKjjjqiChBhZgehRgkghftgN
แจ้ง:TcgrhTg4jbi_jPhhiyhahAgNiS
พี่:TcgNhmfciRiUeSfggnhbfqhDes
ปิด:Tdg6iVhNmIgujXiCgYh8hXf2iR
ยก:TdjTkCiMjMhPjxjVhfhIhIhbhQ
เขียน:TdhQjMjfhmj9jCjukJhgfziUhN
เพลง:Tdghghh6gmiFiIh_gPgUfrg-hV
โดน:TdgRiPgagPiPh5gohzfjgAeyfa
อม:Tdh2jok7hKgniThsgSfTe4f2gU
วันนี้:TdgzhUhOhfhXhEgjgThDhOggfw
เห:TdhQhchvhHhVgjgEgse_ecfrf1
สาม:TdhHgzhphqgHfugqghfFf2e0gh
▁reduce:TdhuiRi9hbfuhJj5g9jujbhdik
ที่นี่:TeeDeteXfWgJfufmekeie2c2dm
▁ทํา:Tegqg8hihPg_gzgqgggSgqhVh7
พูด:TegXiXgLjfiQkJjBmRfKfHgWgG
ดัง:TegmhWfTgmg3hlgRgkfqf2fxfe
ไหม:Tegfi4ish1iniBh5hxgXgcfqgV
สา:Tehmi1jDjBgvhIftg_gmhLfkgA
▁จํากัด:TehRhEinhVhBhAhnh8kJiRhxhQ
นะครับ:Tef4iqjAjYighyhniLilhehmhg
๊:TegkijhrhNgNgcgJgafhfigAge
คอ:TegOiMhKgjg0iDgEhcgpgYgQgH
ถ้า:TfghiAhXh9h3hPigibkOjOg_hV
รุ่น:Tfizg-kNkFi-hWg-gpjSiVjfhk
ตลาด:TfjfiniOjHh8iqisiPhpjVjDkI
ยาก:TfhPh9hMhnhTgciLhWhYhTgQgf
มากกว่า:TfguhAf-gEgehDiHgfgjgzgzge
ชน:TfiFhEgxhXifhbg_g4gBgRgag9
กะ:TfgtiPiFhjgUilf5hkhUf7gMf3
เจอ:Tfg3gxfggXi8hNhch0fsgcgng-
บท:TggNj3ihgQjwjrjWkigjgbhXg4
ช่อง:TgiWgBhkkng6gvg7gLikg-hAhn
สังคม:TgiNgzhah1j9iifljXgxhyiZi2
จีน:TgkOjcn0lVd8iYifh2fldqfye8
▁condition:Tggygve0hQmKi6gNjCjjhbfDff
เฟ:TgihicheiVhKf6fxgzgHgefvfr
วาง:TghUiUihh3g4hPhIg0gvhDimjH
อี:Tgiai9mLh1hjhuichag4gpfbh0
ร้อน:Tgjuhaese5h7gughgDdre1eifI
ลด:TgibkUlkjVfii8mHiUkHkJiujD
สมาชิก:Thefgwe6e-fzfQebe1fgfNgSgD
คง:Thheh3hLg7haf2gygwfcgAfff9
ไม่ใช่:ThgXg9hlhCgYhrg-hFhaghfsfr
ึ:Thh6kCkriHf6jHhyibhIgwiBhD
น์:ThikkomCjIhsiviUhOgygpgRgs
หี:Thh0iThhgChxhshIgrhBfOh9hL
หนังสือ:ThhNgjh8gVgLgpiaf8gof9gJgq
ยิ่ง:ThiBhkhZhEgXhJhhhPhKhKgpg2
บริษัท:ThjLiVjnhUgqiyfvhug6iXh-i4
เคย:Thf6h9ixh0iVhWgtiOhEg-hMgT
▁จังหวัด:Thh8gnhofzhTgof9g_hSgFhHfu
นอก:TihdiNh2hNhIimg9hmjTiogdgN
▁โรงแรม:TifzglgkgqgUhegzgShFgsgggd
อิ:Tih0kIl0hWhVifiIh7hOfygxgw
▁เครื่อง:TihYg2hhhQiRgghVfigBexgehT
ศาสตร์:TijVjDi8iTjYjjhskOg4h5i9hr
แฟน:Tif8iUflgJjDghgvjTfHeDfUhc
ท่า:TihCi1g7hZhxhbgohUgvf3g9hs
ประกอบ:Tiizijjehli0iZiMkHgThRhQia
▁active:TimhkUhBluh3gGd_hpgwh9gIiV
เว็บ:TjfdgPgGgagWgCgMgFfygPe-gh
▁จึง:TjghhviigvgYgvhFjDhHhaglfh
▁ขอ:TjfUfcfsgqfwg3gnhChjf4gXgY
▁บ้าน:TjgEg9gahPh9gyhChhgAfqfGhy
▁select:TjfHeDeigggVfne6d5lgkeiYhl
ตร:TjjUi2jQhPiCjRiigihIgdi7in
ัส:Tjh5iMilgjgOhegyhPf1fyfWe2
▁พระ:Tjf9gKgSg6g1f9g0fAfwedgBgS
ีย:TkhVjAi-hrhUiMg0hdgIgfgRf4
ผลิตภัณฑ์:TkjyjjoVjDg_h3gwf5fugVfdhV
ไ:Tkh5mTm4k3hgiggvh0hcith-hH
ให้กับ:TkgsiNiJh4grhYhdhlg8g2g5g6
โซ:Tkh3iWjckLgQgEfNfdhDhjgigL
▁ชุด:TlgegDgOguh-guh9fQhegrhljH
วน:TliNjgjRirhjhHiJhqflfsgBg6
จะได้:TlgsiJhTiThhiDi3h9jNjcjRiX
ฮ:Tlfvirh5gYfygRfReRe4enfYgz
ภาค:TmiSh2h2gyjJh7g8hqf_fxhGhW
▁patient:TmgTiSevgNk3mUhIhlggikpDlq
อิน:TmiWi0kMjAg4hCgjhihNg1g1gD
นั่ง:TmiFhLgwgyi5hsfqgkgsgvjTi4
▁สามารถ:TmiriijMjNfXhsgtjuk_kqiTiF
▁maximum:Tmi1gJdCgGgUe5gQfTkhhWgshW
กิจกรรม:TmkUhdhmi2iLf_enhliPh7jFjy
ัม:TmiWjal8hhhZiMiOh4fpgWhlgl
ประตู:Tmgbf0gjkkhEgwh5gUg8gzf9hJ
หญิง:TmiAiihqhahYhYhlgfiNhLiaj6
เสริม:Tnh5hJhphGgThmh6hgi3jRg7jB
พนักงาน:TnhjfoiZhMhNiCgxhng4fchPiA
ตะ:TnhHiVh1hPhag8hbfGfGezfuhV
▁potential:TnlAiTipjIhNh5hdlDlYl0lxj8
▁plans:TnhVfYf2gSgshJf6hgkFk0nrnp
▁cell:Tnm9m0k9ptibiniHhViQiRjviR
ิง:Toi0j0kVjTfwjKiAibgUgjgpfQ
ตลอด:TogxgRgPhPgofwfMfKgTf_gcgX
ยาว:TogNgOfrgqhZgIgYfnfwfyfqgK
มากมาย:Tog6gXgkfjf1gxgcgth3isg5gC
▁dose:ToidlkishChFhwiPiCg0kVjNjO
▁ทั้ง:TogJgfh-g6gRgNfRgbiGg9hXgH
ธรรมชาติ:TojdhhkFg2ipg7ghi9jgjFgli8
ใต้:Tog9i5ijjAh2hli9f2gce0f4gX
▁ไป:TohEhSgNh1g_gIgUgUhEhrhYhV
ยู:TpiDhzhwgyfGg4gUd1f1gYe4gK
ประจํา:TpgOhkhHgKhhg3gUfkgKfzhFhm
เตรียม:TpfTe4fOe_iLfffmfLgff2iwj_
รู:Tpgji0hfhTfuiCgdgggfgvf0fC
ที่เป็น:TpiRjKkjhyhch_hGjsidiSjYg-
▁treatment:TphjhKgfgri2iphhgrjhlFohn5
กิ:TpgQjtjKh2gvfbfkfnfqg3fCfM
ก็ได้:Tqf9hchxhGgUgsfehzhuiLg9fb
ขาว:TqgOhfjdgpdZi_g-d2dBfGeDeT
เข้าไป:TqhKgcg5iKgmgQgoiej7j0kTjD
ชั่น:TqjakUlLjCjQi0hbhwgjgNg_hP
▁เปิด:TqhFhVhekJg4hVgDfeiciCgLg3
ศรี:Tqfzh5h-iLiAiIgvfsf5f0g0hG
อก:TqhrhkhahKf6hBfPfJg8gff4gG
้ง:TqihjtjxichviDijhWemeJeZfg
บุคคล:TqhIhOg8fZiOjZgrjdhKgWiKig
ัญ:TrgSiHijgYg8hrhGhPgGgag5gY
▁วิธี:TrhViHi9inkyhCiDhoh4hxhbk0
ทิ:Trggg0hMf4hgiIgUfogWfvh3hS
ครั้ง:TrgRgTgFf4hjgTgjgwhWhLg8gb
ร่างกาย:TrmKmkkVg7lsjFh5g6flghhZiz
พัก:Trg3gngTgPiJieiJg3ighziXjQ
ข้าว:TsjVg4kMgCgffHf7etg6hleie9
จิต:TsiVk2gpjYiJisfXhaf6gNi4g5
ฺ:TsiZknlSiiiAiri_hrfxfcgahH
วิธี:TshkjJhziPjViRiWiGh4i4iRlf
ู:TshGi3ipiXgahkhkgLe7fhfwgR
เดินทาง:Tsn2ifgLkah5hchXhmhXh-iXh-
เย็น:TskSi8iWili5jJiAhffie1f-gM
อาจจะ:TthOhbgQgqh0gnhFjFiHiggZhc
ฟัง:TtipiOidjkiYi5ipiog7hgh-ii
เก่า:TthBgUg_hfjfgZgwfSfIfUdxd0
▁practice:TtmFi9h7iklmmLjoj8hpizklne
นี:TtgQiikWhXiGjRhQhAgfgNhnhW
พี:TtibhegjgWfyfVgGg-gMfygWhe
tics:TtifjjjLhkhSiqhJg7f4hRhkho
จริงๆ:Ttf2hSg3gZfljehYjHh2i1hzgS
รอย:TugtkOish3hdiahBhhf-gkfugR
แนว:TujOjQh6ihjciliCjZi3i7jgjp
พิมพ์:TuhjgMfufzfmfIhBdTdgdCgKhu
พ่อ:Tuj_hifXhof4f4fph_hMhEgRgK
▁meeting:TugKe_cseLkchme4h7gRhIljlL
นัด:Tufqh2f8g9jxi4hMiYi8hgkti6
เร็ว:TujBjjgSjCilgJfxfueLeLgmhc
จะเป็น:Tugyh6hZhbhbglhUiGhah4hhhU
รุ:TufQgqfUfXfLgofIfGfbf2fbfo
ความรู้:TuhCfXiKg4h2j_iFh8fggmfpg5
สู่:TvhnhUh4iRgbgmgHgqf2fEgigg
กด:TvikjzjEk8iChsiYilh-hEhYiG
่น:Tvigj7k9ihh8iUhxhNgwgQgohS
หนุ่ม:TvhoieiAihgJeme-hZhqgwg2f0
ผลิต:TvjojEj_i1hKg5gbfWenfDf6hJ
อย่างไร:TvfIhhhLgzi_hdizisgghagphS
โปรแกรม:Tvh9inkLkPhAiuiphUjAiek8lk
ทั่วไป:Twh0hQjEg7iyiJhniLhvhagjg2
ดํา:TwjwjFi0hph-iHiGgmfXgAh7iA
▁pump:Twl_hlh6icgGhChdhOgfhUh8iz
▁เอ:Twhml5p1jNiVisi5jnjPhlguhL
รัฐ:TwhzjChjg3g_hqh8fsfjfUeggU
ัง:Twinldl8jIh9iXhYh3hBfvgYhk
แก:TwiDk3jghuiEhggeiTeIe1dhdu
ธิ:TwhJjEjPiTiuiWgngxgFejgJga
พวก:TxiDjWjXi2h_hkgNl7j2h_kGfk
แบ:Txi1lEkPi0hZirhoh_gXh5fAfj
ดูแล:TxhJgSf9fpixhNgJgng-iUillD
ครู:Txghezegg8hggZi7ewfbdYgqhS
ฝ่าย:Txhliyh6h-jBiOiojviDhnh9hs
ผิด:TxgijVhVisjRh7jEimh3hsgzhs
เส:Txifk0mLi6iUjogRiyifhijCht
อายุ:TxhJgqgIf_kXhIg-gkg-gZiUgQ
▁สินค้า:TxgTgDh8gDhDgdfFdse0fReOgK
▁ห้อง:TxgFgDgmhShQhigpgBijg7i4hI
อน:Txhtjrk_hnhri3hIhnggfcfvgX
สัก:TygfgpgxhLhEgJfwfWg1f5gphe
ือ:TyhKiSjKhUgFhUgZhBf1f5fQfQ
ดาว:Tyg4g7g8gkeZfIebfDf2fld9fM
เช่น:TygijPk8iejtkDjEnDmDlMkRhC
▁ต้อง:TygihQg2g1gxhJgvhainh_hef-
และการ:TykClAmjjFjAk4iimXk6jtkRhd
ทุกคน:TyfrgOgLgsgYf_ftgahAgYhAgC
ตี:TygtiTh0iyhCiFhDgggBhChdhE
จบ:Tyfqg5guhjhCjLh-iugigXhpg_
แทน:TyjFi5jiiqhZhbicgqgLgQgTgZ
นักเรียน:Tyj4h0hIhdhoe9hJhngwfWiBgX
รี่:TygZieg5g8huiIgNgjfvfkfhf3
ชนิด:TzhihljIh0hthKhahlitiphOgz
คะ:TzfthliFgPggiGhkiIhCgIg1gY
หนัก:TzkTi9h7geilhmhbhtfse4gqfB
วันที่:Tzgngng_g8ksiIhthLhogfhwh9
แต่ง:Tzhfifiqhchjf-hmgng_gChiib
เบอร์:TzgThygbithehshLf0g-h4g1gk
หน่อย:Tzfig6f2gThWg4hOg_gsfpfVfr
▁มัน:TzhXiCiEhugdhphliDgLgbgagw
เนื้อ:TzhVgLgWfmgpgqgFfgfMemf9fi
เตอร์:TziWiEhViSgjfpgud8fBecgDgI
อั:T0hol4m_iBiah5hvi2g-fMgfgo
โด:T0gmiBh8gYejf4eZgFfegkgLfK
▁ครีม:T0gvgzifhJfug5fMfsgwhLh9h0
ตําแหน่ง:T0ijhci5hLi8h4g6h0ihhlj7jb
อันดับ:T0gPhlhbfyipiOiXiOiIiYjKiY
ใกล้:T0i1h7iBiTihhBhhi7ikhxiNiT
รายการ:T0f4i6iQizkOiDhphTiRg8ilk1
จอง:T0fvgGfphphCf6fLeViCgrixhm
ตาย:T0hkkjggi1iiiRjFhlgChsg4jH
ิต:T0hXi0i6hegAh4higrhThKhlgD
โย:T0ipkJh_iIjHiWhLhSfEe5feg4
สอน:T0glgWgpjMhSggibf_fnfWg0im
▁เวลา:T1f7fyergelEgAgifkfRe3ffh7
ิน:T1f5iMidg4g3h1gbgTfcfVfue6
ัต:T1hGjIh9gIgXhIg-ftfZeYfrgs
เย็ด:T1j8lpi9k-iiiniAikhXgLiihD
ติดตาม:T1gDgweugvjEhEiXhCfVfdghla
มากขึ้น:T2iGh6hWgihEhCjPg-hFhghbiS
อากาศ:T2mvjYkFiei7gFgGjnhyfagog1
บู:T2gchVhUgUdpfefifFfsf_egeU
กล้อง:T2eagYgfjYhgfIg3e2hCfuesgf
▁ตาม:T2gvhyg8hQhzhHh8h4hjg-hjit
แผน:T2h7h-hKjPjUhohWhak1mPrxsq
แนะนํา:T2hDgRhbiHirhxhgi2jfk3ifi9
ได้อย่าง:T2gegrg3gugQgUgihthvhxhJgc
หน:T3hJkMj7iGhWjwiBjehOhiiYhI
▁block:T3iAfwgzhmfciad-f4mAlhj4hq
กลับมา:T3gQgTgDhahAfFf9g_eRfReNeb
สอบ:T3hlhmhkg7iLi0kYjEiji5iHi9
มะ:T3jLkSlGiZhphxiwi-iEhOhnhm
ชาติ:T3gphThwgEgPgOhQfVgZfwiYhA
อ่อน:T3hwjPiQhTgGhajGhPfYgOe2fM
สภาพ:T4iYhYiYjDlii4hRjViPg3f5f3
จี:T4hblmkej3hMgigShYfpf3gZfM
▁ท:T4g3hvhriKiJiOhqgtgifoiCil
้อ:T4iPkfmFilhEivhwiFgMfdg7gY
เกาะ:T4hdgZeSgFfagCgHguhtgrghhP
ผู้หญิง:T4hMgnf4hKg-gBg0gPhagRgTiK
จากการ:T4injplCifhKj5iRjNhzhziAg8
▁สาว:T4gmeUe-gFfld2e_efgWfagihG
็ด:T4iLl5lKinh0kGitg9fzgGfphX
ยาง:T5k4irjkitiLiygIiUfthLeKgT
▁events:T5i7glgWhOmJhcfsjMfLezhLjA
ตัด:T5gWhpi-iUg-iJiUghjriUjgi_
รม:T5ikjPmxhphujlgbhtgWf3jAgd
▁เขา:T5giiUg_hFhghqgXh0fKfxgDf4
▁วัด:T5e2dqd-fIgTfzjxeYexdyeuhh
สิ:T5gckclejLhvhYhohghghBhkgF
การใช้:T5kciSjiickDiljCj5iFjljTjv
งค์:T5i6jmj2iphdjDiKipgagqgng5
ตรวจสอบ:T5iFg2ieiHiamkmimgiskPh-jz
นะคะ:T5fWhuhcgah1hcgVgnfufJg5g8
▁thinking:T5hqfMe9gKg8iLiflehZkvlJkA
เท่า:T5gsiaiohdhDiGj9iWjGjIjNhs
ization:T5jZi6jKh5hCgShZhAgthHg_he
ภูมิ:T5h5iJg7hlivgmhKi0fmgFgeft
รายงาน:T5gXhOhjhaiykdj8izeXfEhGjV
▁เดือน:T6h-gIgXgPjGg1hrhRgqfxg6h0
ยอด:T6hIj3glhqgFjIiYh4hMiajPhi
▁ด:T6hyjSimiOhLjSg7iWgmhcizhc
หมอ:T6f6iUg2gdh8kygyhKfKgzi1hK
▁energy:T6tAjxlTj6ikgpgphjhEikgNhW
การแข่งขัน:T6ilhphwhljFh-iTjWhsivinin
บริเวณ:T6iRh4ihg0ighDgDhmhLgOhhhu
ทะเล:T6h9fIfWhmhJgpgagRgRfwgnih
หลวง:T6idhVgQirhEhdihgtgFftkPiH
เยอะ:T7htgngPg0gphcheg2hGhAhwg4
▁drug:T7hVpDiFgDh_kDgRgie3jBi9jR
เหลือ:T7g9gDiEhagqhFiAhwlLj7ingi
นม:T7j3iQk6hViTlKiQg4fke6h2hT
บิ:T7iYjJjEh9fThhfvfvguiVfTeP
แม:T7h6ixiBhSg2h9g7h4gdgcgWge
▁แบบ:T7gkgYgphDhMgsgighi7i3h5iW
เรียก:T7g1hihii9iqhxhqidi1hVjuiy
ครอบครัว:T8hMglgjf9j6isfRkLiHh-iOhD
ป้องกัน:T8ikidjhiPgvhEgthjiPkBimml
อุปกรณ์:T8jShei_jJiHgGgBgThAgYgYhj
วัย:T8fwgwgRfgijgPgNhGgpgShYey
▁ท่าน:T8gMgCh8gVfeg6hjhFhCg2iOg8
เส้นเลือดขอด:T8jigCf-hhgLf3hdfrfchFichq
โรงเรียน:T8g2eEfFfPhjfufsfyhIfQhpgi
บัญชี:T8fhf6gLhqhalAkoiIhnh2jDjx
หรือไม่:T8gnjokoivj0ihjbiThrg2fJg4
ที่คุณ:T9gJgog4gjgQgJf8g2hKhAglfi
น้ํามัน:T9p-k6m5khivieh1iri7h9gfi7
ถนน:T9kGhEiLlDgjh6fJhkfvgthFhB
ไฟฟ้า:T9nwjXlfllibhphcf5gKg6e1hZ
ลบ:T9fQhFhDhHfTiTk_f0hVg8fug3
อะ:T9i6lbnNjkjCitirjsjUhjhShP
▁cases:T9hhiVhQhzk4lIh9l8iaizioiR
▁ร:T-iBlajLivh3jqgOhsh9iXi7iK
▁results:T-gEiafrgXjtkqmbiccaetgwkv
จา:T-hbifg_gmhGgPgggDe0fBfDez
นับ:T-e1fXeLeJiah9lvhIfQhHiOkB
ปกติ:T-jPh1i_iSkJjNiojjk8ipitis
▁ปรสิต:T-f5hThAhDgYhNgnfxfHfRgZgV
▁๑:T-hUiVifiLi0h7ihiViWhJhhit
เหนือ:T-iXjAiAh1f2g0h6g4f2gMfZff
เดิม:T-gminkMjPiQhigigSh8g-hEgD
ี่:T-i8k4l_ihh0jHiChAhLgShBgP
▁options:T-hefGhFh-e9fqfwgenWoliliy
▁ว:T-hViEjfhnhDhlhlgkg0gOgTgd
ยังมี:T_gug8iGhSgHgYg7hQhpikhHfa
ครีม:T_gMhEhMgjhJhMfie1d-e4gsiI
ดิน:T_jCj3jagihdiigsgBgTgLf-gE
▁ก่อน:T_fwhMi2hlhfgrhLhwjBh_jGhY
เย:T_lLl1k_jwi_jTjQimfufxhKgs
ฟุตบอล:T_hTfugugIgBgahqgefggdgtgQ
ตุ:T_hjgqgsfwgDhHhQfpdgdSfVgK
ิล:T_jSlglnj3i4kIi4hagSgfg-ge
สนาม:T_jfhoh1jmhyiJhRiegxfzh7hp
ยังไม่:T_gbhPhOhmhMhNing-gef4f8f8
▁ขนาด:T_hGgBhJfpg7fmi5gQiZh_hYhk
พวกเขา:T_gBhUg3hYflgugghbfkghgpeT
รถยนต์:T_j5h0h9iQhShYfXhTh1hEgLgK
รส:T_iIjKi9hFiFiAhvhzfygZg5gP
ั:UAhokRlGivhRigiRiVg2gEgmhY
๕:UAisjgkLjFgijjjei_hPgohohv
แอ:UAiOmJkMhzhqiAg4ithphJg6gs
▁ใช้:UAjJiAiGiojxhkiVh-gzhchiih
ดร:UAg8gygpf8gOhhgwfrefgBgygx
ประชาชน:UAhufkgQgWiakaguiFeee5i5jN
หาก:UAgXh0hPhThohZg6h9jKiGhOhb
จําหน่าย:UAigifj6i_gshof8f-g3hVhghn
ภาษา:UAhphXiJhMi5hJiYikgVf6g8gl
ไว:UAiej2jmkph5iAg9g-gmgsfGf2
ขาด:UAeJhigTf_hTh8hwgdhVhtfdfW
▁decision:UAeHghdZf3fmjWi5kQnjqknXig
กล่าว:UAf3kWj7iwhllHi6kcfce6fPfe
สั่งซื้อ:UAhhh_lLjEgljmhqjrkbk1nskg
สิ่งที่:UAgiirjShzj7i_jhkjhbh7jNik
กอง:UAg2jihOh9hbgah9gZgCghgpgk
▁diagnostic:UBgyhtfDijjGlckRjzfuiUkEjw
แสง:UBkyjRjwk8ivgwhNh2huhcgBgY
ยุ:UBj2kmjti9iIiug9iPfUgDfef-
รางวัล:UBgyjxfrjxiShDlwi3i1ibiDi5
สมัย:UBgKhzhtgXktg1fphuhshthpfZ
แก้ว:UBgvgCgygrgDhig0hEf_f8f7e2
▁improve:UBf3gFg2gSfJiNkLicixldkMkd
▁trade:UBkrizjknehPiGkFfCiMllgqin
คลิป:UBgbhHh7i0jFiNgYgqfTeOeLhY
เท้า:UBiRgshriCjThsiigQecfKiJjp
ก็จะ:UBguh1hhhdg_f5gvg_hQhugpgw
กีฬา:UBglhoglfWgmhWflgCeafff9gV
กรณี:UBh2iojsh0lCl7iRovmAjUjTh_
จํานวน:UBhdhuhlhdhuigj1iajzjej3iy
รั:UBgVjljsh0fxjEgciKhjhHgegi
าน:UBiikamTiZgshxg8i3hDgLfygk
▁เขต:UBgXg5gugViohJgNfMjbibhlhe
เทคโนโลยี:UBk7gpkckOhPf6fuelhXidhDji
โอกาส:UBhIgNfQhHg1gheujHmjmqipg1
ที่ไม่:UBhth9kBhwgSi7iGidi8h2h8gd
ปู:UChQfdh7fuc8fAfigCeCeifYfH
เฉพาะ:UChShZiWhfh0h9hUh_lSiKi2hd
อบ:UChdi2hphOfShff4fyfRgJfHfZ
ในช่วง:UChYgIg7gRkghPiBiAhjgYh9g_
▁จํานวน:UCgNgXf6gDhohchggsgpgkg7he
▁ถึง:UCgqhBiuh7gVg_iYh0i-hoiYg4
ลม:UCl0jEjIikjYheg9hofAe0gzh1
น่ารัก:UCgRiDhTgsgbfugKi_fCftfdgj
▁ชั้น:UCf4e5e0fVgyhGgOgnhIgJhSgx
▁ช:UCgsgqjHioiohMgXgjhlgzi2h9
สัน:UCgnivjZheh_iPgGhBgYgEf-hO
ผลงาน:UCglhNiHhZhlhcirhkekfAgyhR
ใส:UCikhShkh1fFgyhjfMf2gbhJiP
▁infer:UDePhZgHg9iViXilhAeCgDf4ed
▁โรคสะเก็ดเงิน:UDgjgBijgYijhgghg5hVgdkHjm
ศูนย์:UDi-gXhqieggjkg8gEjSg6iJhD
▁ง:UDlbnnqDmWfToJnvpDpCoKnViy
คนที่:UDfwgGfJfxiWhGgciif8fbhfhB
ปัจจุบัน:UDgxjMi-hmmGh1iLgdemfNf_h-
กาย:UDmom_mYi7kIk7iqjzgagLiYiX
▁่:UEhblUmAj8gqkIicjAiDhbisg2
ประโยชน์:UEjZiqiGiNiUj_j_kagvmsjRkD
มาจาก:UEiokZm1jTisjLiIjqh2hGjfgX
มือถือ:UEidjEg1kni3f9hJhthNhYgbjC
▁มิ:UEgchLhGf8gMgigWfUfvfpgIf_
ลู:UEghgjhMhsgXg0g4gzgjgofWgQ
จะต้อง:UEgsh7g1g8geg9iQiTk8k7jgiH
สั่ง:UEhAgvgmhlhohCgmhHhtgakfiy
ขน:UEiuithyg2iEiDgmhHf0fbhBgl
▁medicine:UEiylyjPhFkqm0h1h5foj1lAju
ตัน:UEkNkvltjYhQj0jTjch9h0hLhC
▁ศูนย์:UFhrfzgWhPh6h2hGetgwfVfthN
เส้น:UFkHkSl3m3irkLjLh8hliehliJ
▁ตัว:UFirjuiaj8iYhLiig8gVgdf2hp
ิก:UFiJk9k-jYiKikg-h_gWhJgBf4
สูงสุด:UFiWhigEgHf0gWhNgmhmghgtgv
โบ:UFguhng7gpfIfHgDfJgBhAemff
▁กม:UFhbgmhPg7fyh7hEhYigiZhVg1
▁choose:UFfmeWgVgEdyfafPgNnZoukMhO
เฮ:UFhciaiohdgJgbe5fffsgghOhQ
เขต:UFhJh6h3hVhghUg-gQiwiDhphL
สบาย:UGg8glgXfyhfiHgjh2griqhqis
▁จัด:UGgigCgvhNhtgHgEgbhlhCiaiU
▁ธ:UGgagtiiiMgqhrhWfuhBfwhgiT
คัน:UGi1i4iRjNh8ioe-hFfYc3eMd4
พื้น:UGiIfchegqf-hmglhVgLfqhBhM
ขณะ:UGluk0nNkhnIizjAmMlPihlpiO
ัก:UGifkylIjghSiKhAgpgmgTgBhJ
▁ห:UGf_hoicg4glgJfrf0fbe0flgZ
ออ:UGephug0fwgfevgEeugUfVeRgE
ถ่าย:UGhqjbiZjwiugkhsgZhlfphNhn
มอบ:UHhjh9iBkYgZgjg-hdhNgPgNe4
สุดท้าย:UHgXhFgQe4hygxgzhbf3fDgqfn
มนุษย์:UHhBiahbgvi-iTe3isfadugQgf
ประเทศไทย:UHewiwi5fTgthVg7hUjNgBi4g2
▁วิธีการ:UHhyh7iGjSjkhPiwiiiui7i4ls
ท้อง:UHlSjYjfhkjaiQh8hRenfchvhI
ฮา:UHgzi1jQhpgRgPgEhvghgzfRgC
ราคาถูก:UHgTgAf7gSgIhPiwhKhpi1grhF
ฐาน:UHhkhQgYgQhGl5hxi0gFfFiGh3
ทร:UHjyjfkFjziejbivhGhGgxh_iQ
แน่นอน:UHgxidhLhqgthkhEiEh9iDgrhS
▁ส่ง:UHixh3hzmDh_gFhxg3elege6gA
▁บริการ:UHgifafUhPfYg3gofKgFg9gdhp
▁หน้า:UHfggNfnekilg-ejgmfNfKgsg7
ฟ้า:UIgGg1fTf1fZf0engLjXgwgGfl
เลี้ยง:UIhthijdhghBiRg1hWg7e3hSht
สนุก:UIgphzfzg-goe2fahnd5gdeIf5
ที่ผ่านมา:UIgEfcgCf_iQf-gtgmfgewfvgz
ว่าจะ:UIhMhzhqh1hFgeiXiujgkJkKjS
ที่เรา:UIiHhwi8h0g-hugwibiSh9inhw
ติดต่อ:UIgPgngPjiixikhBhsiPiahLi_
นาง:UIghhuhtg9hHeXf2fZf2fEhth4
ข้อความ:UIhXjWhjj4lGidiNlJggdxeogb
๊ก:UIhfjoi6i-gbhGgKhGfegQf1gd
ลีก:UIgUg_g0huhbi7hhg5gtiPghgp
กล:UIjIkwkCl-jZiziDiziAiViYiU
จ่าย:UJh8iRhGjCghh1jehahUiJhoiM
วิทยา:UJg7h-gyg_hoiJf7heere5dhfo
เวอร์:UJhAhNflgPgmgNhLfNfRfZffgr
ตรวจ:UJhdhugBiNkzlBlrjIfwhEfnjD
เอก:UJgZlKlmi2gkh8hYiuiGhJhmgP
แพ:UJiAiLhchQgYhogRiThRhehHiK
ด์:UJgvjTjpiXhHgpfcgBf1gMfZgC
เจ้าหน้าที่:UJjVigiJh1iNijhOizgbfHilh9
▁response:UJg1jvfti2jbgYiWjWetgee3h1
▁า:UKjZqOofnhf5lJnPn9nqq-lnjO
หาย:UKhEi5gTgpjOhMhdgbdHe9e4ig
ควย:UKgykKgwh0iYhfhLhJfGfCfQey
ครบ:UKfsgPgVgdgDhHf9ftg7gCgfg0
ใช้งาน:UKkGiLiOjejZhXhVhbgUh_hNiE
กลาก:UKhZhZjAikh_iKhBhGf_fpizhl
▁planning:UKfkaqdNcUg3g_foi1lPmasQr1
็ก:UKijkrj9i8g6icgziJgef2gugr
▁จน:UKhoijkGiWg8g2f9iDjuizkPfy
ชนะ:UKh8nzixjxfNkul_iSflihkGjH
ประกาศ:UKfvflgWg8hXhhgZfmiTgwh8hw
สน:ULh-hpijiRiJiHgzhkf-frgqgW
อด:ULhlkBh0hfichWgOgHf4gFdvfa
คม:ULg8gjiehAflhRgRg6gUgIhMfv
เลข:ULd7gVeMhliijHkZfpfhgfgph2
▁รีวิว:ULfJfogIglg2jEiuiIgHhAgZgp
▁ซื้อ:ULevhAgggehIgWg0gUhMhZg9hb
▁temporal:ULhkfqbmg6wLgMhbirf9e-fcjU
สัตว์:ULiEg1iziSgRhJhjgBeddKdke2
เหตุ:UMhVjvhciJlHj6iclkhKhEhLhn
▁วันที่:UMgyg2hGhliWhchBgvgjgLhShb
เป็นการ:UMi6kCjejTicjPiikajfkVkpi3
ถาม:UMhoirj0kniQj5lHlAg-hSgThm
▁รวม:UMfuglf8gJh_gyhfgngfgnflgy
▁ฉัน:UMhUg6h6hWgZf-hWiEiRhqgrgH
ล่า:UMhkj5hEjSgwhahohOg_f5fig7
▁วิ:UMfGgTgwhXgtgwgjgmhsiPfYf9
ดังกล่าว:UMhLjWkyiXiglii3mziOgoh0g6
▁สี:UMiRf8inh6iYiKiAh7gwhbgOgX
▁คลิป:UMgPgShvikiZjwhNhxfTeyfJgx
ื่อ:UMi3kFlGi6hyi9h1g9gNfmf4f3
กฎหมาย:UMgkjahJfzkjnnirlUjpixikmC
ลอ:UNfcg8hXgyg_hBhthOiJhTgPgL
สื่อ:UNjejAiring7hKfyg3ihhDgAgk
ซ์:UNg5iliFhlgSgCgpgHfAgGeFe5
▁apply:UNhwh3htjqjJg-iPiSlvkVjIkQ
ภา:UNhZiZhSf2gVgofMhHhShIg8hh
สนใจ:UNiRiziEiNjAh2iWk2h9klkskA
▁lab:UNigjVjMjtjtkTkVgtdbgvdeiN
นคร:UNhVgShMhNffg7gbdvftfCgtgE
ปิ:UNiVhyhUhCfVfGfEgWfbgKgUgO
▁difference:UNgLg_hif6iIi9nvhxh9lLighN
▁patients:UNgSiCgagajOk7gsh_iBkCpllJ
▁โรงเรียน:UNg3dzfxgChmfPfWemggerhChc
สถานที่:UOg4eWgae_gzhTfXgmiEgfiMim
แหล่ง:UOgmgzhFfyiNjpg5iBgsgcgwhD
เกาหลี:UOgjhEhBfPfhhTgHgXgPephifu
คอน:UOh5h4h4hQhliggEirhNgifIfU
รู้สึก:UOkFjyjMjSkljJkgllfyhthphe
เสมอ:UOgOg9h-h5hdgrjRini5kXhtg_
รายละเอียด:UOh_hwlfjPjOjkjElIlzkylMkM
ไร:UOeRj0hlhxgqh5flg0gFhNgBfn
สะ:UOiAkkkIjEiUiGhKhNghf0hRhE
ดวง:UOiqilg9hXihigiaiohJiTiEg8
โทร:UOjNiDgAm3jNg8hygficiXjRkc
ไม่สามารถ:UPjEh9iOi2iEish8ikkuiug-hk
▁แ:UPhvjHi3hUhdiVhaipgvgdgYg8
เลือด:UPmMmYhSj-mumskIiPe3gXiAjQ
▁ไม่มี:UPgegahFhOghg1gff3hTfze8fX
พัน:UPhDhshIhygBgBgAhTf6hegFgR
ส่วนลด:UPiRkbkViMeykHlkjcn5o-lqjx
ปล่อย:UPjfkplZlEhFishdhshff-f_hF
แพ้:UPgVkOivi4jSjslMjhhjh_hshF
ลึก:UPiaiMhkikhFh6iwhMfifjhLg-
คอมพิวเตอร์:UPg2fthNhXhChWg-h0g8hEhPh3
ฉบับ:UPhRj0kuigjyiXiqjdivhQithx
แบบนี้:UPfdgvgbg1hdgrhJiEgpg2f7gL
สัปดาห์:UPkYhvh6evlcjOkGi3hXhIhujy
ประสบการณ์:UPhOeoeygcjahzh9iTggicfWgC
▁อา:UQhnmvlRiZjFiHivjMhwg9gGgZ
ุน:UQg6kZkch2hajAhVhGd1eJfbf3
ิด:UQh5mIk8iniDjTh1gPede7flfg
ฐ:UQidiUj3hahhjbjMhZhQfeh0g_
แท้:UQgYhJiPh9f9kIilhCgKfneXfB
นั่น:UQfMhJhtg0gtgsgmgqe0fMfUfX
▁ร้าน:UQeRfAfsgMgVfyfPe0f0fffMf5
▁ว่า:UQg5iekKhvgxi8j1kcieimiohR
เข้าใจ:UQiKidi5jFiujwmMl4gahsiljI
ด่วน:UQgfgvfIhZigiUgChMhSgFh4h5
▁ชื่อ:UQf4gniFg9kZhRgNhFhfiMi5iW
ย้าย:UQjugUgci9gXhEiqfYgohbg8h5
ราชการ:URiriUiLhEkQjKhViYf-goiPhe
ช่าง:URg0eaiLi8gAgOfefXfwfSflfL
แล:URgChkhphXjYiZhihDflfkeagO
▁รถ:URh0grgCg9g3gKfhfjf6fcfcfX
สะดวก:URhUhwibhLggh6gyiKj2kCi-jM
คิดว่า:URgtgZg9hDgwh_iCj0hriaiFhH
ผู้ชาย:URf8hVgFgbingWhrivf-gHddeB
ความคิดเห็น:URgrhdhJg4ihj2kMlnhdidhrhh
แตก:URhjhLgfhMhdhTf2gVgEhvfYfV
▁anta:URhbklkfiGf7hyjSiphagbgLgd
มากๆ:UShthZgOgegvhXhihHgpg4f8fn
บัตร:UShChegwizgIipfYgeiqh_hQhF
แยก:USh6hpj8i3iPjyj4hpkDjXjMh4
ที่ได้:USg9iciXiCgkiAhxhhhGhOiRg8
ลํา:USiMkXjhjEjUimhkjehLhcigjB
ของการ:USjhlYlOjNirjhiykkiAikjChq
สมัคร:USe5iHf6ikg3h6gkhuiIjvhSie
▁หลัง:UTeVe1eWf1hIfgg2gpexeneXgN
้ม:UTiglonDjchIjEiAhog1gYhvhb
เป็นที่:UThlhNi3iPgphQgYggg-h0iuhx
ไฟล์:UTiPiRh1hYkQjShpibgYgyiXiU
เค้า:UThhiBkxiWgxiGhxkTjaiPjPgc
▁เม:UTh1hTgpgwgTg3fqfJf9ekiDhP
ฏ:UThqkBkVhhh-k9iqjshWgVhvhj
ปฏิบัติ:UTkDjYh_iZkJlbj5kliuiplOm-
อัล:UUf8jUjUikgZgThZf2hGhsfrfb
วิจัย:UUl6k4mHiFkUnnoDnYfGiFi5ld
สิทธิ์:UUhIj9hrhxhviug-hgjzi6iXiQ
เริ่มต้น:UUgsf5f1i1hjfngNfqhjiOgUg9
เดียวกัน:UUitiUkOiAiohzhojBjQiykVh-
จร:UUiLioiSiihDhygzhCgDgbhQgz
▁เนื่องจาก:UUiajXlgi4iNjniFnOlLktjjf0
เด็ด:UUgwjmguhSgtg8gXf8gBgmhVhz
ของเขา:UUhpmnmCkPhzikfPkPhLiUhleb
▁โอ:UUe7hyhZhdgBfbeneDeOeCcufD
แก้:UUe4ibiMgxhZjQkyjPiEh0h7i0
การใช้งาน:UUjrhOjJjSi_hbhHhjhNiuhoir
▁ครั้ง:UVgtgbfae-jEg1hMhEfafegOhB
ฝัน:UVhKevejiNf_fnhdeIgTfwjdjW
เทพ:UVfbgOfSgreggJhEeKfreje8f7
▁changes:UVh6gyj5iMiohpqkkAkgnOkRnB
ทําการ:UViRiPiRjJiHiWhUh0i0iujfjd
รู้จัก:UVf4ghguhMjKgihTfad8grffga
นก:UVdtfNfafIfDflgYfBe_evfJiC
▁น้ํา:UVj0gNhUhIiwgKhigeeReafgh7
เที่ยว:UViDevedgThJgAg_fUffgYg8ip
อีกครั้ง:UVfXgVhHgCgXe8fAf6fegBe-eS
ได้เลย:UVgZi_iJikgehhhNh3i9jPi1h-
ร้อง:UVdoe0dSgqi2i7iohwezemfPhn
ขึ้นมา:UVlvlwmsjvgTiih4k7jBkokyiX
อยู่ที่:UVf3gJgMgWf3gbgie2fEe7gSgV
▁อาหาร:UViihoivgHgEhQfYgMh3hBgTgt
โฆษณา:UVgfgniohnetgagDggkcjcgqgx
กล่อง:UVh3hhhPjThBgQgig2f1g4eqf2
แสน:UVgngsfagvfUfcgZfkeigAf_g-
▁ประกาศ:UVgGgZguhwhFiahkgzjtiJi3jT
ร้าย:UWerhlczgFhofWeUgsc1e4eVe4
รูปภาพ:UWeteJhEgDgUgGfogEiFgWg4g6
ห้องพัก:UWgthKhngXf8h1g0f6glfJhLfl
เล่า:UWfwhhhYhShzjJhjiSeVf3fvfn
นิยม:UWh4iBfqgvhEflhph2goh_itiI
ไข่:UWhVh7kvg4emj2ghgWfPhjfPem
ไปยัง:UWiwhihUjqiTgfgTgghhf6iQh4
ยิง:UWgvjAgPiWg7i3g0hrhef-heiO
คร:UWh2hFh-iBhdipiNhohmgmhqhp
โชว์:UWhqhPghjkhbhhhNgJfMd3fRgG
ซู:UWf1eYgGgxdCeYf0eHfAfbfifl
วด:UWhlithahagShsgweielfAfKgG
▁หนัง:UWhigvgKhbhBhle6gCfWf5fzft
รูปแบบ:UXhyh-imiAhChcg9ioj1jkiSiy
ที่ดีที่สุด:UXgpgQf3gRfygsgcgJhfh7g8fz
ุด:UXhXkLi7hnh9iqhcgRfbgGfEe3
▁ลด:UXf_iOjZh7f8iFkRgijNi8hQhY
คณะ:UXiniBiOhPiGhtgfiEgwfnjDgs
สุข:UXh7g6iWhoisibgrgieHgcipjv
วั:UXglhahsgyg7iKhMgAeIeDdofx
บอกว่า:UXf8iDiTh9hUidislViviyh_fx
องค์:UXgRglhGfsh9hsiHg9g8gHg3hH
ฝาก:UXe3fze1hQfYfrhIgCiSh9hQhS
ท่องเที่ยว:UXh_eyedfSfmhhhYf8f1gTgcha
เข:UXgrkejQiBiIjShphyevfDglgZ
▁ทาง:UYj7iUi2mZiGhShOi_ipishNhW
เฉ:UYikkDkKiHhjh2hYi5iOhoiVhU
▁benefit:UYh6joiIiyffkKi5lUkjpslljn
เพศ:UYmMmok5ktkvhuitkPjEg8hrhz
▁ยา:UYixn4jniXkqmHh4h8gDi-hUhe
▁อย่าง:UYfqgNg8f-gzhEhHinidiOhkgL
แฟชั่น:UYg6hJf6fzgWfFfTf3hDg6fafv
ตํารวจ:UYiGkefhh9jRjrgniAdidgg4km
ที่อยู่:UYiLgthBiVhuh0gjhMiZhliei8
▁bind:UZiPmUj0kJgPiHickEjOlzi1iq
กู:UZhalXkji0gOhahrilb9cjfKdo
▁ช่วย:UZgNhKhIhQgAiQhriShBirh0h0
หอม:UZiBikjdiKiagTgrh1frfrgRgF
อาจารย์:UZihiFiikxlCimkYk4gafkh6iX
เอส:UZgzjdlMjEgugigSfme_eXfagJ
ทราบ:UZhGhahqhch-jDifiBf7gzgthi
ไม่เคย:UZfafYfhgehFfnfreIfad-d8eo
ออกไป:UZiEkwjfiThDiggYish0htgsf4
สนับสนุน:UZgYg8fohggBjkhGjug1gxfziH
จะไม่:UZg_hxh4hihJiCiFhTishwgMg8
▁ดี:UZg4ksiliehohzgiinf-jphjhA
ยังไง:UZfehTgkhgiygyiTiZiojOiNih
▁compare:UZgSgzhlf7jIjinmkooFtekPin
๓:UZhnhrhbiEhAiohUg_fWdZgKgW
▁ดังนั้น:UZgjhhiKhKhShWiNiWgohPgEft
ห์:UZgWiLiAhfgngFgkfnfkf7fZgd
แก้ไข:UZfKgQhGgFiLhTkeiJiCiFhZjs
ได้ที่:UZh3jAiejYiqiCgnhtiahGiPi7
สไตล์:UZfze3ejeLhCecd6fdhvhrhFgv
พิธี:UZimgPg6iJileqgAgOgTd7hQiY
เชียงใหม่:UZime-iPjPeJiRhShZiMjbiSd7
ฝึก:UZiNhwg_h0iAiVjehUfugChLkb
ัน:UZhnj2kniJhvhnh3ijfxfjhBhA
▁วันนี้:Uahuhbhui6iuggg-gvgahYhMgl
ศาล:UahMjXhbhphKjkhXjaiGhijyh0
มาร์:Uah_iYiThphVg4gGgAe_fkhViN
ทหาร:UagXhff3hXgeibf_fYfcfqh1iZ
ทัน:Uaf3iKhAgmici6gxhQhYhFjbjD
ด้วยการ:UaiQjdjoiFiGiphkiigggPhNhB
เมนู:UaeffYiEglgTiDgPf_ihiBkcka
▁ทุก:Uaf2gxgVg7gygsfjf5gkf4f1gw
กลายเป็น:Uaf9hDhLftgxe1fXgaeQfSfveo
ปลูก:UakahtlRkQgmf0iMhhgUg6heiA
ขยาย:UajminjzkKhMj4lhj4kljxkAkE
ญา:Uajymkl_jhjIjYiPikfsfhf5gQ
แพทย์:UahEkwg5h4lsowiNhchJiLleix
เสร็จ:UbfRf1gvgKg1iUhbhye7d_ibiP
บุญ:UbiXhwfxgpiIiDhuh6fqgKhgiC
สก:Ubhig-jTiXgYg3fLf2g5f1hEgs
อัตรา:UbgZingrfwhyhxlUiLj3j7iuju
ดอก:Ubh4jrjxjFhqg-iGijgEiAi9hg
ตัวอย่าง:UbiEigknj1lJnClhnVmklxkIkh
ถือ:UbitixhpiUhih8hhiOiFhniXiL
บั:UbgdhYiFgZgogpf4hfhah6f1ff
สัญญา:UbfaiBfcirhujMilimkfkZj7j-
▁ผ:UbijiHiBg8gZhUiHhWgNgxhRhL
ก็คือ:UbhSjTlIicgqg_h3hng_irjngy
นักศึกษา:UbkKhuhGh0iAgThChfg8gsiMhV
▁สิ่งที่:UbghhsinhNiFixh9jNiGi0kFiH
ละคร:Ubh6lsh0jzkGixiDiFgjhSj5io
ประเภท:Ubg2gJhGgui8hRgMhUjJizhbha
คล:Ubimhziyj-jBjRiDighSgthaiJ
๐:UbgjhchfhwhPg2hZgWgNfZfify
ไม:UbfwjdiKiIg7h6hDgjfagBgWgR
ปลาย:Ubigh3jPjhhdiZh6iXhVhgiNhd
หวาน:Ucf1iMiBhSgdf6iSg3eod9egg8
ควบคุม:UcjIi8hOjCiNh2iHhhiBgViakh
รอง:UchQkQjohChpjUkVjXi1i2jIiF
▁ชั่วโมง:UchAfkf5hWkcgGgmgMhthWhoiJ
ตอนนี้:UcgCiBhtidisgohyjCjMixiDhP
่อ:Uchqjji_iShYheh5hVf7fLgJgE
พยายาม:UcjehLgghEhehEh2j7kCjJk3js
▁ภาพ:UcgkgkgUhKh9hdgGgLemeZeVgO
ออกจาก:UciyjOjPiBiclCiJjDjljgg_gv
ลักษณะ:Uchpi_h9g7jaiziPkqiGh6h0h6
ร้านค้า:UciPfCmAhGfmi6egiAjYjRjAgs
แบ่ง:Ucgnh_iwjkhLgjj6hYkFkokCim
าว:UdhWiwjThzhEhjg4hIgvg7gMhd
ที่ใช้:UdjJh4hdhwjVheiShofYgng1iV
โปร:Udh5hziIj3eZfJgHf_iSh9iKiA
เกิน:UdikhBhWf_gwhrj0hxkijJh7hP
ชุมชน:UdjffHhJg_h-hqg4gffYgzjDi5
ก็มี:UdgGgfgugIg6ggfthCgHggfsfa
ในปี:UdhShsk2iWiYg4gNg-inf9iwgJ
กับการ:UdgwhvhMgMgzheghh1hIg5g2gS
็ค:UdhekWjMi4hdiihHh6fzf_g2gO
ทุน:UdhPiFe-h-hTj0hmijixjSj6kL
ล้าง:UdhTgkirgJg2iHhjeffxfYhChx
เจ้าของ:UdfNetfifUgBfOe1fnfhehflfz
ให้บริการ:UdgTgzgEjMe2hlftgijvlcjSie
ความเป็น:UdhWiiiRg8hzh2hZihgmhCh1hC
เกร:Udh4jhjUh4hsiBgvgdeTgEfqf3
▁บาง:Udg9hPhdhWiLioiCjXjEjciHjD
แชร์:UdieeeegjkkTfqingqe7hbftiY
โปรโมชั่น:UdhrjFh6jtfKgZgViSlMmdk0jL
▁benefits:UdhhiihWivg0jZjmkWiZo6igjF
จุ:UdlSjgjbiagJfKf-fxe8e6eufW
▁ใคร:Udd4gngHgHhZfbgQfQejeofjf9
หน้าที่:UehOhAhFgpiVgygbhUgpgQi-hy
ง่ายๆ:UegDh4hQhchjh2hbhJhIgogFiB
วิ่ง:UeoEjEg3kNimjdkEh5e1gOiEji
บุ:UehZhyhufwg4gUg_hGejf2ewfi
▁ขอบคุณ:UegOfugMhMgjhchPiAgDf_fcgH
โทษ:Uef9k7hAh8mUl1ntoskFjVickR
ํา:UeiFk2mFiQhzjciNi-f0fchshr
โปรด:UeftfrfogmgqgigkgXidg2gWg-
ต่างประเทศ:Uegvhmg8gSg2hCh9gGfbfsfAfF
ขับ:UeoaljkonyjVjDhpiugCgjggiX
▁เพิ่ม:Uef-fofefSgff1iOfJhxiCfkiA
พระราช:Ufg0h1f_esiggkgDfYdubSh1iX
▁คํา:Ufe_h-gIgqi4hahxiqfjfefshM
ไม่ต้อง:UfhZgxhvhngEg1hSgmjgiShche
หัวใจ:UfkDjjfMjAjvj7gSimhpiDkqh8
๔:Ufh5jIhjg5gPiShugkgdfbgXgH
ไกล:UfiFgnglhohAgRhOfdgSf5gsgM
ที่ดิน:UficgagmfMg5h5iLg5fpgwfyhz
สํา:UfjAjFkPichCg_g6hehPhuiyhe
สอบถาม:Ufgefmhih8gJhmiNiWg6hifph0
ธนาคาร:UfhohEjLjtf1lGhcjWmGm_kxi0
ล์:Ufksi6ldlIith4hEhDhwhehAhd
ภัย:UfiBgjfNe_h2fifXgsfciaf_hO
โป:UfishDgpgifOfKfLfVePemeSfU
เกิดขึ้น:Uggoi4gdh3mCjIh7lxgnhqhJhi
ตน:UghyiAhshJhKh5hFijhcf8hyiU
ชิ้น:UghBhOjzhUiljbhpifhfguhqgI
คะแนน:UghMiahoiMjFmFmIkWkajTkiiB
หยุด:Uggoh-hNhqiHh9gcgUiIhRg1i3
▁เธ:UghWh-ishcgtg6g6gzgJfpgRgo
▁รายการ:Uge5gaflgwighagdfYfofSf0hg
ส่งเสริม:UgjDi3irjJexhYiFh3iyh6hCiL
ดีกว่า:UgfxgggBhDhFhgixhmiFkIhwhX
ไท:UggJiDhLhHhwiJgtgzgLgAhEhS
ระยะ:UgjJikhwhukJhjiohuigiUiuj_
▁ยัง:UgjLk7kzjqh1jVhkj0iQiuh_gy
เช้า:UgjYgAgCjXhAeofXe8figPfMgD
ไร้:UghWhRijiJfwg5gvgah2f_fpef
เปิดตัว:Uhe7gpipk8gZfAf_d1hKhGh-hl
ได้รับการ:Uhg9ipiJiAhVioh7iDgegghQg1
ทน:UhlGi3jtiBiEjMigjWjDikish8
น่าจะ:UhiqivixjLichejDlwjKjsiDha
ออกแบบ:UhgjfGgmgpdmeCfjffg4h1jEkK
แผ่น:UhhPelfWgDfSgRfde5gGgshKhj
รร:UhhRkrjohOjCkrhkiMhlhChHh4
บาท:UhfXjQhphbfYiokehsibiph_hD
ที่มา:Uhirinj2hriElCh_k6itihi3hk
พันธุ์:UhhAiAiOf9hPhWhkgxiRiOgZgm
ล่ะ:UhjmmFoFjLikjLi2lvjGjLjbhF
▁ซึ่งเป็น:UhjVkQqAk_hGiSiXkujeiamtgb
ึง:Uhjkl2l3kNkVjfi2hIerfCfBgo
สต:UhhEfjhMg-h2h2hKgFfReyg2g1
สถาน:UhgxgjgYfuhbhBf1f9hdgZhPiJ
เกษตร:UhlLijlfjPfagHf_fHeufpcadl
เธ:UihAg7hJg-gKg2gxgKgHf4g0gl
▁สมัครสมาชิก:UicTfxeegEe-d9e5ecgChie-hx
เน้น:Uii4j4jki-hokdjQjemHjsnej2
๑:Uig_iGjQiSh8iXiTjNjChTiMiG
หลากหลาย:UigpfwhSflfwgigzh0jMlAhjgW
่ํา:UihUjTjVhVhFh5hMgDfegMfsf7
อร:UihojYhfhahsguiEejejfofxgr
แบรนด์:UijWiZk0h-gbh-fogvhhi9gdgJ
องค์กร:UikSiZjCg9jdkyhEi0f6g2iBix
สํานักงาน:Uig-geiIf8g2h8f5g1gCfhjfis
รีบ:Uig8jqgmhHixiJgehygggcg8h1
▁relationship:UjjxjjiNjEo5lqlkqWg4lWj4jq
ล้าน:UjfwhNexhvg1gYhagSe9f4gLhq
สิทธิ:Ujgeihg_gph-i-hEhxjGiDiKjN
แต่ละ:Ujg-hUiwhfgjhFhQhbjSi2iehG
การทํา:UjhshJiChthHhKhhh9hyh7jpkF
ฟา:UjgvixhghLftfte4gaglhUe6e6
กว้าง:UjiLhki5i4gAhmhvhti-h3hVgB
▁ลูก:UjgziOhIiSiYj4iuiVgIgHf_hY
ไก่:UjgzgCgngjfbgOeOf1eGgGebe3
ไทยรัฐ:Ujf2hliIgCiTi3eyhZgLgwfSgu
นาม:UjfyiChHfqjQhfgNhSfkfWgggs
แล้วก็:UjgyjWkMiyg2hrhZjOiAhuhtfM
duction:UjjKjNjPkShHhnkIjAgygtgNhK
ได:Ukikj2kejgg_hQg5gdfRgigFf2
เอกสาร:Ukh_iuiihckjmli-lzi4i3k8lD
เสื้อ:UkiPgYf9grgmgLgBf9ghgRgKgz
เซอร์:UkguiWiajghNhKgughg2gYhMgu
มาตรฐาน:Ukgfe4g5gzgmiji8gKlPiWiFi9
▁evidence:Ukigj_i_iXlfuTnrq-fzgxeqhC
▁ระบบ:UkjpizkEl5kAiAiNhdkAkdiajP
แมว:Ukfygcg1hrgIhlhfgzf6d4erfa
▁นัก:UkfGiIgnf_g4hTgehMeBeKeJfj
▁นอกจากนี้:UkgYhXm0gvhOi-gqmnoCnGmLfI
ประจําปี:UkiQg3jQgsiZhbhLhchufDjQi2
take:UkjDjQiLiwhwiKhVh1hAhwiAiZ
เรีย:UlfDkdhVg_iMjigfg8gyhNgafa
อีกด้วย:UliXiMkxgrf9hng2iSigjajghk
แห:UliBh0iSgtgQf-gKgOfMfBf1f-
โรง:UllCg8h2hlhLhHgBgpfofxiig0
สีดํา:UlilgTjhgviEhwgYg2gehxh2gF
กรม:UlhCiGiih5i_iPglhZfdeefPfV
เจริญ:UlmRjXkUjBgNi3geiQgDgeiKgx
ทิ้ง:Ulh9jDkojAhhimhei7ihh7iBga
จะทําให้:UlhQiHiOhlhrhBh0idiIizidia
▁แม่:UliZglf9hFhShRhdgagGe2gtiZ
▁ฮ:UlfXiLh9gZfngHeAd0fBeffagT
กําจัด:Uligk0kphtfcjahbgyi1iciWij
เหล่านี้:UmfOgYgtfhhIgTgAgwe5fDfWe1
▁นาที:UmgrgofDg1kdg2hQhJhGg5h3ig
เอเชีย:UmgmlJlse_f-hwgCjDiIgUjBfc
ิว:UmiRiliuh3gViahWfefNfwfPgj
▁draw:UmgOiPfAisfUeyhVfcf4hYhJh2
จ้าง:UmhLgggOh5hyiKiYhZh-jBj-jy
ก็ไม่:UmhQhjjKhSgrhkg8hoiRhQgmfD
แข็ง:UmkqjVi-h2gDjUfOgNfQe8eecw
อังกฤษ:UmkHkcmSglfSh1ktgoeygLdlfL
ผัก:UmlIjsjci1h6jTgGfyezgFfLeA
กก:UmgShQhuhLfthVg8hHhPgrgqf5
ทู:UmgshBhIiKf8gRf3fcfhe4f2hD
ขั้นตอน:UmiwiFi8jHizgHh4irjZiVk-lc
เป็นคน:UmgphkgtgDiNhGf_ihfbfAhsgs
โห:UmfgiIhEh0g8gWgGg8eYd1fFhC
ภาพยนตร์:UnhziwhBhhgxg9dwg2iOiuiOfw
▁ข้อ:Ungnh_hogwjCjqiPj-jniEhLha
ยังคง:UnhLicigiHhGg5h4iPh2iWgyfy
ที่เกี่ยวข้อง:UnhujVith6kMjChJl6igjOiEiS
ดําเนินการ:Unj9jQjDkZh3iDhhkAkYjrmPlc
การพัฒนา:UnjBigjaiPgMjKj3ixgehdjCjz
ส่วนตัว:UngifOgCgUiAiDgbiviyhLiGi1
ตกแต่ง:UnfafcgpfQg7eugDf_f4fxhkjK
วิดีโอ:UngfhCiejBiMhagNgsgme5fwg4
คดี:UnggkKiBhdkinEipntgCgPiXh_
▁เพื่อให้:Ungqgih6hOgpg2iPh1i4iHjkiJ
▁plasma:UnlgiLiYh-iVgbhzgDfghIiGjG
พุทธ:UnhngPjIgQfDiTkEh3lkjejpkE
สถานี:UnlvjHkflci3img0hBipg9j_jb
จู:UojDjji7jBfXf3g8f8e-eyf2gA
▁อยาก:UogLgMgGglguf9gYg3hPgpiUiA
สต์:UohyitiNhkhQith7g_fhfYgagH
ค์:Uogbh0hxiBf8hkgEg8gygCfufb
คอย:UogOg3fAhPgsgCgYf0iMhShoiC
ตู้:UoikeWiVjHe-e4fvdrg5gXhWiZ
▁บน:UohSg1hChRgKflgvgZg6gegNgb
บันทึก:UoiIifjxjTn6ovmqk0hLg4l-ng
เชื่อ:UogChbgahGf3kplhi2e2gGfphs
▁หลังจาก:Uoh-iVlaj1kRhtiXlHkRi8k3hZ
๒:UohujDjFjBiUi1iCh6i8heihhk
วัยรุ่น:UolriEelgGjHecgVjAhnhllXjV
หวย:Uodxh3dghFgCh2itgefxh5fGhl
กุ:Uoh8i7jbjKfTfmf_hzf1gagYeh
ค้นหา:UohYgIgpgegXh3iDikiShziQip
เศรษฐกิจ:Uoi3g5isgXhylejYide_hYgnh6
หนู:Uog5hOfWgRgXgUhjfXdIb5etfn
เลีย:Uph3kFj8i2h_iMhEhqgTgOfefg
ค้า:UphRiFjChxfxiwh-gog3hmhLg9
▁safety:UpkrhEiQj9h1idedh1h-lpgynA
ี้ย:UpjMk5mMisilkmjKiqgOglhKgx
อส:Upf8gmhXfneVfnfeeQfDe5fOex
เจ็บ:Uphqhzf7gmo1jclhjHeIgagkiu
บิน:UpkNjyhcjVeahvgpg_h2hei4jV
หิน:UphGhViBgGgmh7hKiQh1hhgqdu
ได้ว่า:Uphhj1kZjZgUkEi5lFjlkujWh0
▁ย:UpiSizinh1iQighRh6f7f6gLgV
คอม:UpgthKguich4hNgYg1f-hKeefi
นํามา:UpglhKhqhGg6gvgkg_gjhpiEgt
▁๒:UphaiIiTibiahYhnhTiZhDhgg7
เกมส์:Upgehfg8htgogDgCgOfifngVgf
หลังจาก:Uqf8h2irhijRiIiCj7iJhMhngY
▁ซี:Uqh5iwiGjEhzjJgahRgFfjf9gb
ตรา:UqhlhZhCiDg_h7hvfVe9fQgdgb
เราจะ:UqhwjJiJiNhVhUhThaikjQi0jJ
หมู่:UqjLgXgegti4hbgyinh4iPjhi1
สั้น:UqgvhChniEhvi6iuiPh0gTfphH
มหาวิทยาลัย:UqlziJijizi0icijj7iuh5j_g5
ร้อย:UqhKhUgchFg_fnhXgdgihagVhL
กลัว:Uqg9hue8gIiJiQhkjFgHkZiJmH
ประชุม:Uqf5fAdffDjuhvgogffVfmlslN
▁อ่าน:Uqg3hmf8gbhfgphhgne3gEfGgH
▁ข้อมูล:UqhFg8iViylxozk9jhhBhafbje
▁determine:UqiJilikgzhMmGm2nomTo6oukZ
อร่อย:Uqf6iYjhgYfihwfZhrfPgYgFfr
วิน:UqgPhShvhZhIiCfxgQgNgYfYfd
ฝน:Uqh-egfXenjugFiliqhCfYd-fC
ขัด:UqiOigjEhviKi1iSifgefkgrgv
รายได้:UqhFhOfiiNfhi2kTiOg-iwgMja
ไปที่:UrhYgShBh9ingjgchch0g-jjiI
สํานัก:UrgUf9iXhlhch8hDhHhggvhziP
▁สํานักงาน:Urgnglhng2hNheg5ghfzf-hiic
มู:Uriui2jtiHfWghgwhYgYgmgJf-
ซอย:UrhQhujylljBjgfqjZiziviqif
อล:Urh7iOhRighfgmgJfuf9gbfigo
สําหรับการ:Urh_jDjLiGhrjGiSkBktjckJii
แท:Urknkcl6lHjUkMjijXhFhUiqkc
▁อัน:Urf9illMg8gih0iXiuiGhthAgy
รัฐบาล:UrinkRigh6hwjoiphAhFfzh_jH
นาที:UrhziBgRi4m-hvkEiziHhcjljw
มั่นใจ:Urh8gzgkgOfXkHh_jagxjyinlL
▁dynamic:Urm4lSh4lAhXhihAiIeRhlgahs
ชี:Uring_jJjmfmg-fIfgg3g5g1hH
ช่วยให้:UriRh6j5irgriWjYjMhzj2jLjA
ขั้น:UrgjglfggDhef9iIhQiPh1hxh-
ประหยัด:UrimgOicgUgAg-ihfxh0j6h7j2
▁ถนน:UrjogFjIkwgshmfHhgiAhph1hS
โหลด:UrlFi0inlEiWgBjCgkg7gvfwh4
▁ค้นหา:UsfqfPeJe0iDhyiXg5gBgafpih
ลับ:Ushhjrh0ijhwi5i5gTeud-f6iN
ถูกต้อง:UshziRjehhioktkmj4jgjhjXjU
ทันที:Usgxi9hTjAi4gtfViikYjziUhM
การจัด:UshJhChUhTivh4h9injdi8lIk1
▁ข:Usi2lmlIidiDj0isksh0iviuhD
ขนาดเล็ก:Ushyf-hug3hRgJipiCiWhzgSgY
▁กลุ่ม:UsiChYhRgvh7gugdhXhPgeikhu
ฆ:UshtjKjCjCiAhJhOhYgsfdhQhw
เรื่องนี้:Ushii4jKjLjuhdhYk3gHhGgrfC
บรร:Usj-lLjqh7gXiLiUh4hyiCjXiD
พยาธิ:UsgAh1gjhqgfkPfbglf0gEhlfq
▁กระเป๋า:Usi2fogMhpgDgdguhYg0gdfsgc
พิจารณา:UshxkAi1igjUnRmwrLqargpQlQ
แฮ:UsgTjwkcjAg-hrevgxfKfXgThQ
ประธาน:UtjEkAkpjsgRfxdihYfVdXihg1
นําเสนอ:UtmHkGpWnVhdnUlKoeoQoErulw
ัย:UtjTokp2kfhkkxiIlkjOiMjchM
จํากัด:UtgQgohYgShbh0iliTnYkDjLib
สถาบัน:UtiljnkYiah2lahkkrkfjVlRiN
เชื้อ:UtlWiyk0jXiyiriQgufCfOhDfR
ปรากฏ:UtirkzjojekfkLjtmdghgXgvha
คณะกรรมการ:UtgFghh0fFg9g8iIkimxk7lEiM
เสื้อผ้า:Utg-fAgDgLgVdrfOejhfgJgBf2
น้ําหนัก:UtoFjujri4gthSnCi7iKiRhPg_
วร:UtfyhagVgDgWgyg0e9e8ebeje1
เชิง:UtiGh-h_hzibjZjjkPhXiZhqg9
▁เด็ก:Utgdg5gngdg2hWgKgZfOeQfYfZ
▁เว็บ:Utf7gbg3hHhZg8hBgrgWggf6hF
ฤ:UthWk0i-hmi6iViGi0gWgng5iJ
ความรัก:UtjAifgehTk6hli0k2f2hDhKhS
ซุ:UtgYgyjoiLe8gFeufCgaglhPgC
ฟิ:Uui-jZi9iLhIgsgkiChghWg4gM
มัก:UuiVigh_hBi7iyhtiihQhJhgh3
ศักดิ์:Uug0i2hWiihth2hQhVhLgDgTgi
คลอง:UujHhOh0j1hIhjhygtg2gpghhF
้ว:UuiTkYlJibgWiGidhMgdgLfbfw
ัว:UugeimiFhEg_gSg8gFe4fHfGga
บริหาร:Uuj_kGixiNh_h2iwhnh6izkdmM
สาน:Uuh4hhiZiEhahBgdhzgUgGhMgB
แห้ง:Uuk5hnjXiihUiCgxgmfjfjdSee
พลาด:UugFgIfegUgwfXgZgJhkh_hMgd
▁channel:UulHg6kNpehghMhVgRhZgOhikW
เสนอ:UugSgnhIjWfyiLh7jIlLlElVjA
มุม:UugQg-guhQgkh5h6ichCiTgNfu
▁นํา:UukPjJkTj0hbigh3h4hFfljGik
ติดตั้ง:UuiZgcini2fvfjhagShEishFj6
เพชร:UufogdeXelfYfYg1fggWgkfkfI
ตั๋วเครื่องบิน:Uuhcg4f4h3g2h-higKgkhLfXgE
เช่า:Uvf6cEdufpfGhMghfujIichrg-
เช็ค:UviygoiVj8hxmTmwjPjLkRh_jW
ส่วนใหญ่:Uvh_hug8gQg-jOjFkAjckPj-hP
▁เซ:Uvhsj5kblMh0hxhWgTg1hAibge
นําไป:UvkujilGkEhhh7iQjmiojjlQi-
โพสต์:Uvf2f5gegQgOdDfMfLfXeIdGeS
ห้าม:Uvfuhzh3g2idhFfmhApEi1hTgu
ศึก:UvfdhiflfdiYg4fwg0e6h5f2fF
ผู้ใช้:Uvh5gKg3g0hTgFhBh-g2g7hfiE
▁อําเภอ:UvgIfYftgPglf2gyfjgHgFgqhr
ั่ง:Uvh7jykdiCiLjUlEhRfEfYgsgy
▁อยู่:Uviui5iLibhYhPgRgkh3hohXh0
เลยครับ:UvhnjLkvj-iHhshPi5jXjQjsi1
ชู:Uvi3i9kwjQeZhkgag6fwgRjBgG
งาม:UvgRgcgheCf2fIgVf7hzhSjlgv
พลัง:Uvtqnsj0mFhnikehjliOi4hef0
โทรศัพท์:UvhzjTf0m7kMhujMibiAiFiOkT
รองเท้า:UwiifQizgLhviTfjhhglgyhhfl
ลักษณ์:UwiNjoiziTiChtg3g8gbgdexga
๖:Uwiai2i-ijhRhUhggJenecf0gZ
จัดการ:Uwjxjfirh7j0iLhvjYh9jImdmJ
สิว:Uwf9hsgZdxijhkfxgOd8epf0h4
▁ติดต่อ:Uwgbf8f_jFiphkgEhciKinguid
สัง:UwhuipjuiJhZhlg1iegkf3hsh1
อบรม:UwiufTgUilhTibhfhpiFh1jKko
เหล็ก:UwlMjekSiSfJimfzf9g4hKfqfL
ที่พัก:UwfleZeseTfcgmgEfHg6gqgAgM
▁แถม:Uwgog8isgtf4f6h-hqiljqhJg-
▁ซ:Uwf5iVlWldh-ilhYgdhQgvgKhT
ไล:UwfQiaiFiGiahYgPgMghhAfWgc
กรุง:UwgUjcgeiQiFilhOffgVfBg6ho
เทคนิค:UwjgjTjSkCiXi8iwhihYhgjNm-
กรุงเทพฯ:UwgJi6f2ghhKiUeXhIi1gPi2gS
▁เกม:UwhkimhiiSh3gjg_hBfPfjgDf_
▁ประเภท:UwhahAieheigh2gSjClElCichT
ชัน:UwkWlmlvkUiPjkjDi_g2gsh0g4
กลิ่น:UwjihqhzhAjeeQhYiCdQeXc8d6
เพิ่มขึ้น:Uwjoiie3eshyhYovg3dtg9fZlr
ที่น่า:UwgdhVg3gOhqhAhXiTf2g2gIgs
อดีต:Uwf8gigshOj9g0ewgFgdfce1du
ฝ้ากระ:UxhyjjihhxbgjGhIh_g7hyg4gU
ไม่รู้:UxgzguiUiJh5izkFidhPhPgygv
๊อ:UxgCj6jfgdgxhpf_gMfyfOgcfu
วิธีการ:Uxh7iih5i_iihZiOiji_jOjGlX
ไต:UxkKlSlLkgiAjhisfPcheRg0g1
สมบูรณ์:UxhkhfiwiHf_h0gehUi3hciihw
โต๊ะ:UxgNe_ede8gOgteId8flfChpga
เส้นทาง:Uxnbinjdo-iNi_gqi-hliNhiiJ
▁เอา:UxhrjMiqiegyh9hziphxiJihhX
โจ:Uxh1joiBjNhSgmgFhCeyfDd3fe
คับ:Uxh8fciVjlgIg-g7g3hifggHfr
ต้า:UxgPjXiEhKg-jbhpgEf-fYftf9
▁อย่า:Uxe_e2gyhHgFhohvfujDg_fkg4
ลล์:Uxi_jDj9kaiujIh3hqhMgUhahJ
ธา:Uxgkh3hWhPiQiBgDg4f-fIfygv
คุณจะ:UxfMhGfCgrhRfLhEgAfPgweqgE
ที่น่าสนใจ:UxhHhZhcgeilhHh5jkgWjFgxht
แปลก:Uxi6iWiggrjNhPj1kMhJh2gHgt
เรื่องราว:UxgLfvfGhPlViCgFjFfvg2gjgY
ถุง:Uxi4hrhQhOhKhkg1iJgjhqfUf9
วิทยาศาสตร์:Uxn0kdpOhij0kbiji-eTgad4gs
▁รวมถึง:UxffholJiMgohGfUkWnRkJk0fh
มาแล้ว:UygahliUihhAhPhOhyhrg2ikgz
▁ไม่ต้อง:Uygjfcgtgdgug2gVgRiYg1f4gR
▁มหาวิทยาลัย:UyiyhPhHiQiIhWhlhPghgVgahL
ว่าเป็น:UyhKjTkoivhNhnixi4iGjOjHhD
เติม:Uyi_hvjGiOgYgtjUhojWioitj9
ไฮ:Uyi9kbkQi3ezhFgefQgKgwgYgd
▁เนื้อ:UyhFf1gwfcgUhMg0fpgxf6ghfg
หมวดหมู่:UygmhKikgvl0j7hpifk6jdiShA
อาชีพ:UygmeVfMh-f-gXdFgGi6jziWib
ซะ:UygliFhvhOhnfZfhgngtghfifp
สเต:Uyh3hZhShXgDhbgAfhfpfXfmfi
ต่ํา:Uyhiiki5igfdhdkPguiahhe6ga
หมาย:UyiVjcjAjMjck6i2lyjeiVljir
กระทรวง:UziCh4iwhShMg2e0hNfSesfIeU
เนื้อหา:Uzjfj6ljivknk-iTl9jTiPjwjl
หลายคน:Uzf4f5fPfTjMgZhNhne_gmhhhJ
อํานาจ:UznoojjKkHjJj-hjj5iEhjhmgJ
อาคาร:UzjJfziof0fJijfohbgZgGitiq
ยะ:Uzk2m7lGkfiNjXg3iKf1etgEgr
▁้:UzgjkCjXidhBjahniDhFgdgRgF
▁ไม่ว่าจะเป็น:UziEidmkjifKhQf8mYo6nalag2
ขนาดใหญ่:Uziighhtf_fwgpgkiFh1hui7eq
ดูด:UzkskZjYjrgmh-iyhbfafye_g6
วิชา:UziRhch6hAiKitiQiJhAhtiChn
คู:UzfzgwgYhAfjhDhPgdgFgPfffT
▁การรักษา:Uzg5hKgzg1ifiLi8hbiXiQk2lX
ชวน:UzgzgtgJhohUfVesgugIf1gAgk
▁พอ:Uzh6hLhDgxhAf4gEiMiihnhyhC
▁ที่มี:UziehmhzhqgriWghjhi0iOiTgl
ล้อ:Uzi-gHgtirgygue_glgug4fAgF
สัมผัส:UzlNivgqj3lEgDhli5hGhzgsh4
รัง:UzfqikgQgDiSicgogyfBgTf_iH
จนถึง:U0ijihlPizh4hjibiGksi7k_gu
▁กิจกรรม:U0lPinh5kAkIf8ecilhLhsi9k2
เป็นผู้:U0hqiIiiiag_gKfjiLiQhhjXhl
ทุกอย่าง:U0e3frgEgpfshWfngshefsfqfd
สว:U0gof1jXkUgngcgLeweyfCfxhi
ดื่ม:U0jvjSisgOhljJiRg6fHhhftgB
อุตสาหกรรม:U0lAhvkciDfbhhdvfqfhgDeeeC
▁รายละเอียด:U0gQgfiGh1idjFiPjcjWi3isjL
รับรอง:U0hUgkipihgKkMjuj1jOh5hrjm
สวยงาม:U0etd7hIegdyeQfdgThYi3iwhW
ิม:U0jVmGoojbg7kig4hAfbf7hnfe
ลัด:U0h1knkVjziFjZiihthWfyhjhx
แน่:U0f9ibg8gigSirgniEh0iFjXhq
ผสม:U0i-hMiGgfiCgZjihshMjyg3h4
สิ้น:U0gihKhYhjg-h6h-higCgmgffz
เหมือนกัน:U0gbgjidgqh3hBiSiYiTiyhng6
▁เจ้า:U0hZidihimiIgaikhFfyfUhqhV
ตาราง:U0lWjCjujOjkmXlpi7lElln3oU
▁เมือง:U0hcgvgJg6f3hCfUgngJflg-fs
ประกัน:U0fmgefkgSgojbgchGf7lKeoj1
▁ลง:U1gmgsgyg6gsgEg5f-gNgcgags
บรรยากาศ:U1lCg2gliYk0gvgvlQivhvi3iS
วัฒนธรรม:U1g9fTiJfbfOehgofYfed2d1dy
ให้คุณ:U1fogshChXfehfhOhmhriDg-ft
หม:U1gdiGkVh4gtjMg7iShVeei2gl
่ว:U1iKh8jTgPgHhDh7hAe0eLf-e2
▁นิ้ว:U1gngEg1gmg_gLhMgAgRf1gpg-
หนี:U1iglmhKj_h7iyihhmh2h1holE
จ้า:U1hWjQjfhchYg2hPhxhvgshXfg
ว่าง:U1ihfVhghHhYgtgKe2jHhHgwhz
มั:U1iOkCiehphEgmiChxf5gJfniE
คว้า:U1gEkfimiTfph2h6gtgQfZhjgr
เบา:U1kOjmjijMhghckEhhhPhIg6hE
กาแฟ:U1ieh1i6ftfbfyeLg4g-i9gafl
▁effects:U1lMmvkuj5mOjNloncgzkZiZjY
ที่ต้องการ:U1hphGhXhQfthTgFiokQjKmijW
ไปด้วย:U1jBiYjCiWh_hthHlckjlNl5jB
แดน:U1fTh8ixgpgIiDgphZgbfVfHe2
กล้า:U1jslgiHiofMfxguh5fCf1c5fN
ทําได้:U2iYi4hkixhviTiMkFi0ihi5kJ
สติ:U2i7hoiNhAg7h4f6hSgPgSg4g3
หวัง:U2gZg1dgfyghhFgyhqghgAiRjS
และความ:U2iZiNjKgdiEhhiTjgh5izimg9
เตียง:U2hsiRgMhyjCkKhDfWgcfJjMhr
เมีย:U2g5h3jCh4hLipi3hcgPf_hzgr
ก็ต้อง:U2gFgegffog6gegmg_h6hphXgw
ปรา:U2ghjUiJiXgShGhRhJfkgagEh2
▁ต่อ:U2iOhzg3iEiVhTisiHiLijhyi4
เข้าร่วม:U2gfhFfRg0ivfNgXf_gKfvffiH
โรงพยาบาล:U2gMhifXftkrnwgkgyfPgkklid
เสียว:U2gUhgfZgshwf4hZggePfCfHg6
นิด:U2f6h2hLglgVg5hYhrhuh8gZgO
อาร์:U3gXm4j5iMflg9ejgohugkhIgY
เรียกว่า:U3gviXi3hjj8gkhwiZidh0kSg8
หุ้น:U3i8kCiviQijjuhRiafMiyhTk5
หมู่บ้าน:U3kegIkRiuhdfPiYg7gGhGidjt
แห่งชาติ:U3gne3hZf2gyg1hEfjivhpjZiX
เดอะ:U3gCh7g6hGgzg0fhftgFf1g7f2
ตนเอง:U3hdhshzhdg-h4gwjWioiNi4iQ
้อน:U3hEkSmiiygziliHg-fzeJgIft
วัง:U3eof3eegNf7eVe3eddgdxfAgy
ดัน:U3mzkKjBjeiTikjIi6hKhpiBjA
พร้อมกับ:U3iKjyl6iVifjdhxkIjTiVkDhP
ไซ:U3g9jllGjJhfhgg6g0f4gZgDgG
▁โครงการ:U3h4fBhRiziPgzgcgPgigfmAmu
ใช่:U3jAltmjkSh2lDjTlqkRjZi5hv
▁appropriate:U3gCfqfxebhRhBg3jFjCi6jEiN
็อก:U3hPj_jihSgGhyfggAgRgZfXgD
▁อุปกรณ์:U3hbgMg_hNhhgrgBgMg9gXfog6
▁ตอน:U3g9jKhciylughiviuhPfpiMjs
หมู:U4iRhMkWhiezhuf8gndNcXgMfG
กระเป๋า:U4jDgTfYgrf7gMhPgGfwfwfagp
นิ้ว:U4fsgngkhahof6g3fGfdeufyg0
พืช:U4jgi_jphNhqgWgshSfcgCeWfO
ครึ่ง:U4iWglgthXgUfilefxgyjihViB
ฟัน:U4d8gyicfTfpj4fpg4e8fyiQgt
หน้าอก:U4gwfQddc_e8g9ffffg8gxhZhI
ทุ:U4hxiQithQgdjBhqhffugdjLjh
เพื่อให้:U4iFjfkKjHhsjEiSjbjVhujSh9
ดาวน์โหลด:U4jYkJlfnBhyi4l3iXiykUhWkB
ทรัพย์:U4heiaeXf8hJiOgWgsg7iJgeiM
ใบหน้า:U4e4g4glfdh4hWghiDgnhfi-if
การทํางาน:U4iWfrg8jii1ixhShPe7gEigjc
▁ถูก:U4hniqiiiThvjci7j0jVjNi5iC
เรียนรู้:U4hciRiyh8imjdjRirgli9ihjH
มากที่สุด:U4gkgse9fwgHgMg3gbg9g6gZgA
ดําเนิน:U4kdjuizjljBhVhxiTh7iLjMkT
เงื่อนไข:U5h9iakMjoiMlUhWnb0MulmZjG
▁requirements:U5gpfrgPfAg1hhhFiTk0hzjfhX
แอร์:U5irkhhehWhZfkftfufperfYgn
ท้าย:U5fUhYgliJiMhli_i0hYhPggh2
ชัด:U5iGjfjniHhMjtjOiXhHgsiih3
สรุป:U5fqh_hShgh8kij_kihLhRiPiM
ปวด:U5ixjfiWiJmOlBksi-eqgbihhX
▁อิ:U5f2kFlAhtiQisjhixgugAgSg2
กี:U5ffi2h9hBg0h4ghgnfggMgHeu
เมื่อวันที่:U5ibiUkKi7kfiOhRiwh8gmjAhG
▁สถานที่:U5gyfggwgBhugYfygFhYgSgKh4
ยุค:U5gggyg3folAf7fbeIe_dpd-cm
ไปแล้ว:U5fugKgRgsg9gOg5gQgNgJgQgW
▁monitoring:U5kwgRgLkQl3j-m-jsgzjAk5sr
คุ้ม:U5jHk6i7jhgbjMi3kXjClpj3iR
เล่ม:U5hbh5jRhijfh1jnhKfofKfQgs
ลิน:U5g0jpkGi8h_jtffhehai1gbeM
ราว:U5iAmFkyi9g0kNgxifhah7hvgr
ภาวะ:U5kDjvjYhnlujphlkshlhniuiq
ียน:U5hOjnj-i2g8jBhwiBfqf6fNfR
ข้าม:U5h4fzf9ithOewhmdwhYgYfyf1
▁เลย:U5gifmg4gNgre7gLhYh9gpgafS
หู:U5gdiihBihi7jOgrg-epeWhJh_
ร่า:U6gbkaibgYgniEgogggJg0fEfu
แชมป์:U6hki5hbhTfLhzgjhGg-ffkZhR
ประชา:U6hEeqf0fNhMhQgggQdqfpgahd
ไหล:U6mzkFiplyjri4klhxemhJfuiU
▁agents:U6kUmvhYkWhShhhDkUkgjGjTiy
นึก:U6hGkAh3isiyiKh4jYfZgWhUfz
สีขาว:U6gqdpiTfhgUlGhIfyhWiaiHgv
ปฏิ:U6ifjXitiHjliLkVhEgDfjhcjO
การรักษา:U6iPjzixhnj4khjYiojGj6nNm8
ชิง:U6hiizhwhwfcgihCiKhzhGiSgL
ทีมชาติ:U6fPf4fjezfseSgfdagqiMj0iG
▁เล่น:U6hiiGgPh5iQgEhFg1fvgyhNhh
▁เพลง:U6hwgbipiBg8hfiBhDhlhRhohL
ภาษี:U6hadhfRfrbCf3jgfGiHhMeGhE
สําเร็จ:U7huiKhfhVgUh1g2hchGg9kZjX
ซี่:U7hFhjiNiMengygPgof_fRe1ea
▁สร้าง:U7fyfRhNgvgFf2f7fTesepfRgw
แลนด์:U7fCeVe9eZfCf0fpeBf5fseYfd
รีวิว:U7eHfZf9f4gqiiidhxgng8f7gN
อําเภอ:U7g4fDgBf9hQgshSfpf9fygqhJ
จัง:U7jrkRjainhih9fEjjgefvhMgD
ความปลอดภัย:U7kqgug6iRhAhqesgtf2kpgfoo
เวิร์ม:U7dRgUeqfOe-hmfPcjdBduemde
▁บทความ:U7gagWgxfrixhjgsgmf6fvfHgN
แปล:U7ifhMjnj7hehqphjifyf2gbhc
พระองค์:U7k3kKkLipkjiciKh9f8dzhogb
นว:U7huiyjbidhFidhZg2hjhrhhgh
สมุนไพร:U7g8jijxgOibi-gyhlfEiwhqhj
หลวงพ่อ:U7gGeSe7f3ftg0gCg3gtgmjdhg
▁กระ:U7hPi2jChVgbiHgghKgNfwgGgA
หล่อ:U7iZhChpg_f3fygjfNgifHgWhg
▁หนังโป๊:U7f2gLezgPe9e-e1eKeqfie7fs
ท้องถิ่น:U7l8dpi1hcjYiVjKhyhjh-iTjG
ภู:U7jKhFhHhjfhgOiVhGhMfNiehb
ที่สามารถ:U7lajskfjif1jIgXlNmdlzlFi4
จง:U7k_kLkzjDhrlgi_lhh-g3h1f1
จอ:U7jZhsiYkrizgQiNgIiqhTjNiH
▁รักษา:U7iljzish-kZkSjFi6hdi6lSlj
ตั:U7jFjulQkqiHkxjfi7i3iMjskS
ที่มีความ:U7jQiZjOg1hbiihpjbicizi8g2
แดด:U7l0j4j3h0jchXggi1i7kVgogN
ดีๆ:U7ffgQf_gZfUg4f3gkguiWgMfZ
ไพ:U8gZhrfngLfGgVfSf3f9f_gvgy
▁shared:U8iVecjPi2hxhChOi5j-lhkcic
ช้าง:U8gafChkiCgmhOh3gsd5eOfRfe
โฮ:U8gjhbgag0frfbeoeqfce-exf0
หลุด:U8iQjWgrjHigh5i4gbjYi2gRjc
▁เกี่ยวกับเรา:U8eWfRh-g8hNh7gDhRf9fzeTgg
ปลอดภัย:U8j6iLhoijgGibfMhVfpknfjnD
cok:U8eohlf0gKfthZe4f4eKfTfyf8
ราบ:U8gGjNiJf_hDi3gLhVfkgohJg6
หัวข้อ:U8hQhXjwiykEkYiVl2hieyj6jG
ทุกวัน:U8gohbgwg8hjg9ftgbg2hagZgx
คําถาม:U8hgiVmCjDhPj_jrmqi7iph9g9
เดี่ยว:U8iNjJhLiJiaiFihhZkMiGhtic
เดอร์:U8fvhrfshIgGekgLd1cjeNfgfb
หล:U8hjkBkBjYk7jxjTiEifg4hpjq
๊า:U8iAl5l-iag9h2jCiJf2gAfPgK
คุ:U8gohCiphQfagmgfhNh8g_hmfQ
เราได้:U8hpiVinhogNichDhfh3h-iVg5
ก้าว:U8h8gXf5hrgvgRgqgDgMgMg9gx
▁จุด:U8gggugMgQg8iagxh6hygqigiG
้อย:U9i4lVlfhyghifg3hrgfffe3er
แจ:U9ick9iKjLh4hVgnhIgphtgOgS
▁ร้านอาหาร:U9e9fUgsfefLfZfVfXgrgff_gN
ปรับปรุง:U9fxgJibglgKiDl7iXj6lUi5k6
ยอมรับ:U9gOkcjJjnfkjuj2lpljlIlQiI
▁รวมทั้ง:U9gPg1iZfphtheg4jlkGjjinfy
▁หนอน:U9fygQhAgogDgpf7fjeefLfkf5
บํารุง:U9jNgiingigvgaf3fugEhshOjs
ประชาสัมพันธ์:U9g5fnf0g_gnhYgngWgqgwhljQ
ยืนยัน:U9fbi5hViOgXlKjtkNhXgkhLi5
เชิญ:U9fnfqfGg_gffHfJgAgte3gPg4
ว์:U9gqhsibg8gMhCgYgUfwfkfcgC
▁สมัคร:U9fVh1g5iqiAhNhbh0hsiihUi0
เด่น:U9iPjvg3h_hYjhg6hrhpiEhWgM
หัน:U9hohPhXhyhQgVhGhMgOg_gHhC
จัดส่ง:U9leiHjSm9hhh8iiiNhbijh7gu
แซ:U9gSi9lDjFgAhsggg4g4g6g5gs
คนไทย:U9c2hRfucufygugPgrgLfRhTgb
ซ่า:U9gmkcjlhsfYgjdxfmgIgPczcg
ฝ:U-hChMhXgfgygYhTg7f_glgcgn
▁กําลัง:U-kEibhYhQhxf1gNhufbfAfbfo
มุ:U-hriKjSiagIhaing8fhesgNho
รับสมัคร:U-hIiwghjCjPg9hVhikXj6jBji
วาด:U-hmishghAfHeHh0fPdAdog6h6
วงศ์:U-hojbjPhMjIhvfQhnitiUh7fr
ใช้เวลา:U-higJfwg_jqfCgbf2fafahFhA
chron:U-hAhBgEijl1iViMgueOeZfojQ
เนีย:U-fyiBh5gjhCh5gugkgXfwgif3
โก้:U-gaimh-gdc6fQdOeQeoerdEco
▁ร่วม:U-hDhfhJhqiNfzgrgvgXhef-ho
ที่ดีที่สุดใน:U-f3fzeRf1gvgAgifngPgSf7gE
อารมณ์:U-kblMgLiGo9iWjNoufVh1iPil
ลุก:U-iDi1gMi6iAhigbgye9fHewfx
หอ:U-fpfrfnhXgVfPgze-f3fFgPg3
คล้าย:U-gHg1hugjjSgNhGi1hlhcg-gQ
หนอง:U-iIhOg7iOhxgdfjgBfleFhDgv
เผ:U-h5iViIhwgMhKg8hBgBf3gRgp
ดารา:U-fVjDhCevf7g-dUfpgvf8f9eO
ที่สําคัญ:U-iukGkjiJjKkiiZkVi2jil9iR
แน:U-fyhpiPgxhuhsglg7hXgFgtg3
กางเกง:U-hVgQiVgdgvgwhFhIghgUg5hD
เจอร์:U-i-kOiMiUgqfae9dJeqeOgleb
▁เป็นต้น:U-ixiimJiNkYkoi7nHlplLmbjL
อัพ:U_hLh6i_hsf3gEjOgqghhOgeip
ดุ:U_huh9gOg_gEf7gbf2eae4fAf4
บอร์ด:U_gXgXfvfHgDfqdugFgZfpgLfO
สาเหตุ:U_h6j1jGiBmGl7jbpkibhzhSgr
ทั่ว:U_gng_gbg9gcgegZgBgbgQgKgF
ปีที่:U_hph7j6h3h8i6ixiDhYfUjWif
▁สาย:U_jQhvhfmFjejJhQh2hchNfpiD
สัญญาณ:U_lHlhkPsTldibk-jRgug6fxil
โรงงาน:U_k3ffj-higRgheWfSe5gOfHgE
ขอให้:U_ereReEg9hZgah8hEgzeXf9iA
แอบ:U_hAjqgrjAgfhgiKhDhahDhcko
สภา:U_h-fmiah9hFjheXg6kcjCmzhd
▁โดยมี:U_hmhfjSi4ieh0hBkYijh8jZhN
จํานวนมาก:U_hbgqf_gRglhCg3hVhQh1hsgy
ช่วยเหลือ:U_g7gFf_ighumohgoPlimTmTlf
มงคล:U_hAhSfagdhgg8i2hbfdhfgrjE
▁ทัวร์:U_hmdbdhhPfffQf5eYfbgbfmg4
กํา:U_hvlIlajMhxiqhliag2g7hbgI
าร:U_gdk_jAhoichqg7iDgPhUhfhx
▁ล้าน:VAeogacwfygjfsiHfUeXfDfWgh
ปะ:VAjRjijRiahigsgeimg5hEe3gv
คุย:VAfFflelichhgigxiOf1gDgpgm
โพ:VAjvici_hTf5fyg5haflg0fahB
ด้วยกัน:VAgLgPflfSifgPfQiRf8hFg6gu
กระทู้:VAfAgZgYhQjFjHhUjreCdKjYhM
ขวา:VAiajBjejbhXi0hig-fkgagWgu
ฝั่ง:VAiIhrfxjXgqf8hOgshpjGh3ia
ยุโรป:VAlpgmlzgAeuhDhQcydBeQd1dx
ปกครอง:VAjEilioiOjEhVh_iGhAf9ikks
ชี้:VAg2iZheifjik_kbitfZelgfjJ
หน่วยงาน:VAkNiAjmg5inkShTkriLhdkdi-
▁ถ:VBiKhViwi_iAh0hNgIgef7gGhn
เครื่องมือ:VBj4hGi-jPiBhniPf5hGhYiTkR
▁คณะ:VBhZhJhJg5hyhJgvhfgZgQhggg
เปอร์:VBgphpfyf-fwd0hJehfgfufifo
ที่ถูก:VBhWi-hWhtiZhlhBjIijhyjLig
▁กัน:VBi5kql4ijhpgyf4i1i1jJiqiZ
ปุ่ม:VBkAjZjQlkjEgEh1iCiVhihljM
แมน:VBf4ipiWgef9hOf4hXf8fNfIf9
คาร์:VBjQi-jWhwhEiXd6gzhNfle5ex
ขึ้นไป:VBiRh3gWgWf_gkieg5hchih-iY
เพิ่ง:VBgBgyhnhNiMfuh6hYeleTfhgW
▁ทําไม:VBgbjhjFiujYjmijlihNh6g3f5
หาด:VBhGhFfchzhih_hJhRhOhfhVhx
พวกเรา:VBhPiZiCg1e3hMeqh0jnkEjRgl
▁กรุณา:VBgifYgLgyhHgthOhnitglgthQ
ตั้งอยู่:VBiShiilfygJiSfpgPhLf4iUhh
ดนตรี:VBiGiOiWj8j-i9iqhXhngkiRij
ไร่:VBiPh8f1hjg7gngVfid5fOekfl
▁เน:VBhxi2lsiUiOjkh4hPhFgPiohw
วัสดุ:VCmFhkl7ifjDhceyizjijMhTgj
เช่นกัน:VCfSgtgyf4hQgNfwgwgAgHftgB
ช้า:VCjniXgvihkIgXjVhagXfig9hb
เป้าหมาย:VCjfiDhZhZfDiYhgh5mZjNu-p_
เหตุผล:VChokCjahUjupYjdrHkHk5j_iK
มิตร:VCgxiXgJf-jbhVg-hOe8hLhEhd
ก้า:VCglkOj9jDf1iqfghEhSgufAdb
สูตร:VChKkVjgiNjDlHmPkXjylHkvlv
▁จากนั้น:VCgHhbk2iKiUf1hNiJhghDidfv
▁หน้าแรก:VCdQdrede_hJfue4ePgEe8e7gw
ียง:VCi-mPnijBivkBjQipgDgtgigz
▁ราคาถูก:VCf5f6e9f1gKglihgYgliqgghM
▁โดยเฉพาะ:VCith0ijgUhsh4fBiukDiYk3hU
▁ผล:VChVjVh1iKjakTmgkMfQhHg9jK
▁และมี:VDg2giiohEgtgJgUiLjfiyhKe4
บาร์:VDgrhvf3g7ezgfgMe2gJgSeYfs
ระยะเวลา:VDjohNh4iSmUiKhZi9lDjKkuku
คุณสมบัติ:VDlykIlaiojLjHh_mgnJnclLjI
▁เข้า:VDf3gdf9hnhOfvgLfpgaghgrhY
ภาษาอังกฤษ:VDiSiGkgfli9ixlfkGgkgriGhu
กี้:VDcxhWg1ffe8gYdzf8cdc5b9dW
กรอบ:VDgMgygggohDffhBgOhMhPf0gY
สุดยอด:VDfthfgof7fxhVgXgzgshAh7fr
ยืน:VDk7kDijhFjRi8hxi-g2g_ioiS
แขน:VDjHi6ecjViBfzffeEg7g-fphQ
ที่ไหน:VDgYffhqhce2hWfrfciVh6hpgb
อย่า:VDe9ejf3gZhnhNhRfnh9gTe1hl
กฎ:VDgFj7huirkTkAkZjrlAhmgwjG
ั่น:VDidl0l3jwi-i0jOiWg9gXe-g3
การเดินทาง:VDmWhJfnjfjJgqhwg4fshDf_h1
ด้านล่าง:VDfIfpgSf1hgiIk5hCfxeXc2fH
็ง:VEjklqlLkWi9kTkfiWhOifjYio
ลงไป:VEiQiBjciFglhTifilhXh2iVhe
สี่:VEkwjHhEi6eshJgThbhrg1g5gR
▁เธอ:VEgxh1hqi1iEeXgBfyf2fChIhA
เตือน:VEg4hUgXiKkritjMh0hph8hYky
ของปรสิต:VEgLgLg0f4fFhdffgSeSfefdes
ตัดสินใจ:VEgZjLiXigeylaiJnVrwuWuBkU
ับ:VEiemrm_jui4jbjFhQf3gOgNhK
ั้น:VEkvm2oSmVitk9joisi0iqiCh5
จันทร์:VEjrg2imhuieeUidh_jLgPfnhY
ครั้งนี้:VEiVg9iqiShNgogvj-iwiOjtgG
อันตราย:VEjzkjiDhrk4hXhXjuhknhfFk4
เครือข่าย:VEl1iahSoGhpg4fAhlhekAiAid
เหตุการณ์:VEihhQexhgrckAg3nZhKftgyhy
ริม:VEjCkWjkkFhfisg2ijiEjMi3h9
การสร้าง:VEh2gkjqhZfWgZf3g4gOgYhUhS
แป:VEkKigh0ihgLgkhghnglhBgijF
เอ็ม:VEhmjGlohvguhthMhPgTfqiOhw
อู:VEhjhMg6hmeVgAf4eygMhpfXgW
วย:VEjqoFpElpgPmQiJkShUh2ipgq
▁รอบ:VEhhgSgch2hpgchAgpiwiZhPgu
ผู้ที่:VEfUhShZg2hNgYgkhng3gvh6gU
▁เลือก:VEfUexfRf-gSfvgDfdlAlKhih8
ลี่:VEg_iCiwiPhYikglhHgTgMfOfc
ของผู้:VFgVhziEg4hIhDgOiCgqfxiPgq
แข่ง:VFiKhmgeiHhkgLgxhSfVgTgEgw
ภายใต้:VFiqiykBicgVhpgsiXj6hIiXgV
▁นาง:VFf4fhgFfqgCepfcfVgBflhMhV
ให้เป็น:VFgPhJg-hTgYfugMggh_hajlih
ีน:VFjhkRmeiai5jKhChQfWf2hJgE
ให้เช่า:VFgvd0fkgzfJhbgPgHjoj_hyhL
ของคน:VFgKhcgsf3iPhbgEg8dkc6gdgP
▁เร:VFiLnmj4kbhTkWgVishGjOiVg6
▁goals:VFg1ihhNg9e8iWiQhjjniks4pN
▁ธันวาคม:VFgtgzg1hThYhYhugogRfYfagf
พื้นฐาน:VFiNiTjziUiqmakUmDjYjHjejK
โฟ:VFj-jcjGjPgsgWfngKgLgef2f4
ological:VFiQjZkmh-jrj1hWkdgMgVghgf
ตี้:VFgph8h3gjgghNfufRfsfqgPg_
▁ผ้า:VFh-fmhNhBhMg9gZfsgPf1frfl
ที่เคย:VFhQg4jih6jdiFgzi9k9i-kogd
ซ้าย:VFhkhmhNhihQhygsg3f-gJf-gS
โคร:VFh4gLgmhJg5hUg4ehf9e1fjfT
▁tests:VFkBhggTirmEmUqSmDimkgh0ky
ไลค์:VFfxhVgOh3hGhFhHiIg2hdg4gm
การจัดการ:VGlTh5iPh7ikjQhhjohijomxm_
การเงิน:VGgehoh4geh1k0kUjQiJi1h_kN
รู้ว่า:VGguiahQjGjXjmjnitflhJhxii
▁ประเทศ:VGhMhPjdeshrgmhLfrhrf5h9fb
ื้อ:VGh9k6kRhViQjzg9hlfZemgAf4
ระบุ:VGf9gpg7gdiejpjciWichfhXiw
อาทิตย์:VGhkfuf7feiWgNhPhbgogWe8gJ
ร่วมกัน:VGkPgvj_hoixiogtl8kGmaoUjV
เข้าสู่:VGgDf9gdhEgcewfbfUhYgUgXgX
แหละ:VGfuk3i-ichdh-hnikgafxgvf3
รายชื่อ:VGgCgigmgGi0iZgJgUjJiriFih
▁คลิก:VGgZhPgiiChjhUgdguhIg7gUg0
เซีย:VGgXjSiwhIf4iFhCgtgSg8gGe-
แว:VGhGhhhHg9hihWfxhJgug-fkfs
จะได้รับ:VGhTjkh5kNgkh1ikickCk9idhd
▁ทั้งนี้:VGechRkCgefDiAfplDjHjNiqfN
สงสัย:VGh0jpiqjTidkDk1m2gXh0gXiT
ชาวบ้าน:VGiwbdhygTimgXjRkqfhg0kcj9
ม้า:VGlTkRjai-fJhUgYhvgKgwfYfK
ชัดเจน:VGiIioi8i3gRj4iQjJjNigjyih
สุนัข:VGeVeDeUg1eHgOeTc1c1bQavdL
มิน:VGhZkKi9hwfRiIenfNgLfyhFfc
กล่าวว่า:VGmUqQsrmufUpBnQjXgqgcfef0
ก็ยัง:VGiaiFi5hTg6gvhOhhg0hghKfZ
เรือน:VGiIiojDjohJfXg5gGfVfzg2g2
การเมือง:VGkQjtkNfdjKnFfulZheiEj9iP
วิเคราะห์:VGjsk6kijjiZnAnUnzitkbkSlH
หลายๆ:VHhngchehGhkgfh3idkXlUj6iX
ให้ได้:VHgPhKgIg6gbgigIgPgngEhTgp
ลงทุน:VHiGhyfzg2elhIhhhnidmfjdk4
▁สาร:VHkFlXmYjdj6jOhrjOhji0iCiA
จอด:VHivhOhohci4g-fNhTi5hqhviW
บริ:VHixhyh2gcfOg6h-fsg5hVfGfl
สเตอร์:VHiXhXhNhXeqe0fGd5dPdZeEd4
กั:VHghlpkVkPiHh9h5jMghg2e-fI
▁พี่:VHgghMfphwhYe5gjhZhkhQhDe-
ก็เป็น:VHf5ikiGhsglhSgoi8g9iMg0f0
ที่บ้าน:VHhMfHiFjnhOgNf8jni-hAgWhr
โส:VHh_iyiLi9hsgxgtgyg5gJg0fw
่อน:VHhZlokujxhUhShjgQe2eefCfk
▁โปรโมชั่น:VHjChfhjjRgbfchMhDjnk9kIjT
เหมาะสม:VHilh4iFgJiHiOiVlflgmLlCjO
กรุงเทพ:VHhGjcg6jzg7iEfyhUjPiOiOh2
สะอาด:VHiqf1iYfSgtiee3fBgvg0jdiY
เร่ง:VHlAkTihjyjMimi1jHg3gYiKix
อยู่แล้ว:VIhuifh8hSf2idh8jWjli6jVi3
รีสอร์ท:VIekekdFdYd_hNe0fRhfiAhthh
าะ:VIh6jvjRinhejJhriifzgLfzgV
▁รูป:VIelgTf9fLh-gxgMgEeVd1dnf6
ทัวร์:VIiVeNdthufef-gWeogLgogvg6
ศิลปะ:VIeCcxe1dpcLaOdcZ7ehbqeTeB
หลักสูตร:VIlIgkilk5ivi9kQhxkFiJoWnd
ด้วยความ:VIiNjXiwhtiHinhzmCiqiQi4gg
▁movement:VItSlyinnhm8hYi4h_e2hIhpk1
กระจก:VIjkf9i5jxgqgNf-gFhkhOgzgJ
รัตน์:VIgGmHi6hZgyi8hAiIg_gYhugX
เรามี:VIhcg9iehthXh9gThvhjhrg-gw
การค้า:VIjZiMkKjifTiVhvfyhkjSiFhs
▁ค่า:VIhogzgyhjhQhqkyhUiFiSguho
พบว่า:VIk_o2pckOjQqImxp3iPlPmglc
วิว:VIgLfcetgTg7hUhOhYjAiqhCh0
นวด:VIhsiji-g7jGjGhngegnh3jHjJ
▁distribution:VIlKioh2mhg7hvihg4g0jdgehS
ถา:VIhghOjHgHg9iAg5hpgbgPhIhD
ทะ:VIhBg8gkgBgphZgbgdfufYf7gJ
▁intervention:VJh3kThLjdhwhxiZkrjmlomOmH
ลาก:VJioj0f5jtjOhRi9hTici4gWik
สืบ:VJjJlpimkQi6kokqkif_gkiUlx
พรีเมียร์ลีก:VJiGg_iHhCffjBjRfzd2h8ehgG
▁ลอง:VJi0gpg_i7iOiEjyickKk6hDiX
ผู้ใหญ่:VJgig6e8e7hMh1hwiadMdYhue9
▁strategy:VJk6mIh5jdhGhbeOj6jzoxsvsH
ท่อ:VJleg0iYlbhThPiKgtfpgThRkF
ฝรั่ง:VJf6gOeIeMgMfHhUfMfZegcldV
฿:VJhDj_kIiRfyiUjBi1h9hvhQgl
ดอกไม้:VJiDg3f8hXirfthchkgdgdgrhO
▁แม้:VJgqg5gpgag2gogMhzhxg2gYfr
▁analysis:VJiIjjjeixjemAncoKhQkcjNkl
หนา:VJiVgigifHfffxhEggf_fYfUe8
หมา:VJfehSgahRe4gnfZfFdxdqb5dS
จุดด่างดํา:VJi5ikk5ikgwivhoiuhDihiDgs
ฆ่า:VJg1lyjTiugliRiXiUikhxlBlt
ซ้ํา:VJhtiijsh8iii3jDkYiUj-jCir
เป็นเรื่อง:VJflfrgLgkifhUg_ibfOf_hUgi
▁เมตร:VJjegBg6h7gngijTfugyfmg-i2
รก:VJhuk5jbiEhEjwgEifgFgNgmfM
มีโอกาส:VJiXiYgejDh8gkhdiXj_kBgwhW
ประวัติ:VJeIfNinhNlOkJhfibiQh7hWge
ก่อสร้าง:VJjFfii0ixfcf2gzgzfHgVf_g5
การเล่น:VJgtkhftj4gngvh_h_hnkii-jS
ข่าวสาร:VJhYhshWh6i8kmheh9gghohRh0
จําเป็น:VKjaiYjcikiBj_iylTj_kvkwi3
▁รอง:VKiOh8jFhuhsihkAjujKjZi0jr
ม่า:VKgyjXhwhghjiPhVg0fofRgHgM
ร่าง:VKkFjCiuiGiHg1jogVgJfqjXkC
▁เย็ด:VKinjfhLivhShzgAgQe9dWg9gH
สนามบิน:VKkXgBeyjCfngKhVg3iwhHi_iO
แย:VKiIjjiyhsh1j4g-ihgOgLgCez
ตัวแทน:VKj4jajZjvfkf5gwhYkJkShhgd
สโมสร:VKgffWhOftekidewhnhhh7iGgE
พนัน:VKf5hGfFgnffgfg8hEgwiegUhG
▁เริ่ม:VKgCfZfxiGiff0g1f2gzgdgihX
อาศัย:VKijhbhzgfhPhYgdirh7hijhiS
โบราณ:VKgPggiif3i-fkiEfbfNf0exdn
หน้ากาก:VKiGgXhXhlgMiif6iigmi0fXhn
นักเตะ:VKfugzfHfndOfke6fGe0fvfIdr
ยาม:VKiWiJhohAkgfMgXg_g7hXiFh9
ป้าย:VKiehYgxithvhkhAfnhHf8guhz
ไม่ค่อย:VLijhEhvg9iDhskhj1itilg4gO
▁โทร:VLgegsdlmyjggvh1fChphhhDk1
บังคับ:VLjmkdhVjnjLhQjPjFmPjHkDlN
ทั้งสอง:VLh_jqkLkHiJhgibjcg6iVhXfQ
▁records:VLePicfrg9n4rZlgjqfogZi8kX
มุ่ง:VLi2hmgZhPgEhLgLhOg7fqjgiO
▁ครู:VLhFe5eyg-hBgfhUfMf6d9hUhm
▁ดาว:VLh4h0itgoe_h9fCh5iqh3gJef
▁ควร:VLfShLfsgMjGh7iMish1iYhihy
โช:VLhliXhsi7gwfWfbe9fcfzftf2
นี้เป็น:VLe5hDh2h_gRgYhRhIftgZgTf2
▁อาจ:VLjXjwiahmjwishglthiingkhF
▁นอกจาก:VLiGhIlFhohCiKhJhungj3i7gS
รหัส:VLfZg-fvjmhKj7itfLiLhBhAis
ชื่น:VLksjUkrjSgfiyg5iwfrgsjAgu
กระแส:VLnfj1gmlUmWjAijj1d8gGewgU
ธรรมดา:VLhWh7iWhOiPiDhJhph5g3gVgD
เหล่า:VLhwhphShhhlgWfJg0gvgTgofb
นิว:VLkLjCl0jUg0kUhhfdgngEgdgc
หน่วย:VLlKivh9iGk2iilhi7jLjQlOlW
ชลบุรี:VLkkepdci2fNfqfXgJfwe_hfjY
▁เสื้อ:VLhDgRfwgLgQgTfofsgQgtf0gS
รัช:VMf3kXh5g4hIi6f2hBgQfbhAhS
▁สนใจ:VMgXhZgSjOh-hYiRjPijkOigjN
ครัว:VMgdethIgYfegGgheVdvdmgMgq
คอร์:VMf_gVf-ghhEiyhjgEfieygDg7
รองรับ:VMiFjAi_jAg9iohrj0kDjgjWjj
ร้า:VMhXjvjlhWguief8gbf6gTese8
ค่อนข้าง:VMhEgPgafJhlgajLiPhBhzgYg1
▁ยูไนเต็ด:VMf4hgf7e5e9hlhAgTe3gjeeeH
เม็ด:VMgqjZhGhAijiNh7hugRhchYhA
ทีมงาน:VMfsf0fNgAgQfifAgBgBfQhFhR
สาขา:VMh9hvimj1i_jrhEjhjOisjjh4
ประวัติศาสตร์:VMgMfyiTgnoPj2iahCcZd_dhdk
▁โร:VMfYkvg4gkdviCeleOfygceuct
เลยค่ะ:VMg3i5kggogJiCgNj3kVi8l0i9
ต้องมี:VMhAgagVgkg-g7gZhfhkhKg5gA
มีปัญหา:VMhVgri1iWj8izi5kehxkGjCix
จอม:VMgIh9fSgtgPexfGfNebedfRfN
ไล่:VMjYkWgCjDkdjSjqjihughkSl7
▁เห็น:VMgSiMhVhEi0j1ijiVhBhYibiR
ขอบคุณ:VMgff9h8ivg_i8jBkWgegdfagf
คาด:VMfmiRfzgaihiAidjggXg7iVjK
โท:VMjelJjQj4j7jqhhiChRgmjDiy
พลังงาน:VMrWjnkfj4iLhMhnioiQjkhsiW
สีแดง:VMlQkPjhlJkPmYjckXgFisgpgu
สัม:VMi6ifj9jSg5hOhLhThxhai1hq
ต้อนรับ:VNg-fUgVjsfIeNe0f0gGe_gjgC
๙:VNhEiWfyhpgohOhshee9e9fxeo
หาร:VNiklKkahEjClcljlLisjWk1je
บาคาร่า:VNfTi9eshgemf7hLfdephZgKgM
ลาน:VNgrfsiIfziGiSfbhciUfAhVgo
๊ะ:VNgLlSlshginhai9hugCe-gtib
ุ่ม:VNk3n2pslkjakfkziaijibi9jF
คนอื่น:VNfJgud_e2lKhmiSkCfTgmhQgX
▁อาคาร:VNhVgUhVgXgChqgJg0gagQhXhU
ผู้เล่น:VNetkGfbh1cvesfUgqh1jFizfd
ก์:VNkSlgnEkriykciyjcgWgYghg4
สมอง:VNkFkLiWisjWiYeIi0brcsjxiC
ึก:VNi3mumIj4kjmTjrkfhghUiGgl
ความรู้สึก:VNmLlMjSmNm4jampqQhBkMkPhX
โป๊:VOgKgoeLfifOe2fzfefUfdeLg6
สุดๆ:VOithcgvgkgIgKhbg0hvg8h-f6
ห้องน้ํา:VOiofDhaeMgThIhcfVe_gUksgt
▁กรุงเทพมหานคร:VOfugPg5fDf_gafBgZi-g6ibgp
กลม:VOhhg3jUjBfni_g8hShQg2fhfW
เทศ:VOh5krkrhmhGiKhyhMgmgThWgm
▁แต่ก็:VOhdi4k1g6gehKgrmLjejOibff
ทําไม:VOgykKjoi9j2jhi9lFgUg6gNfn
ได้ดี:VOhxilhKieh0h3h7iZg4jVhKgV
บ่อย:VOiDiKhShajfh7hnizhThriIid
▁ตอนนี้:VOfDiAhSiflIgBi2iUhFgAgphS
บนใบหน้า:VOfdh5gmfYiWiAg-iOhFgrjth6
ปก:VOgjiThyhYfnhngDh6gMgmfEgG
▁คา:VOgIh-hZhShPhjgWhAhGgdfSfe
ของฉัน:VOgSfxgWf7ggf3gQf8gTftfOf3
งา:VOkvmWk8j6izhphZiVgqglgLf5
๘:VOh2iphbhng2gXiShDhygWfbfH
สิน:VOhzkqjHjiiPi4hwhkhFiCgzhD
▁factors:VOjpmIkJgYkopQlsvopvphnkkO
คิ:VOdJhpgTgKgviAfogwf8ecgGes
▁สิงหาคม:VPixhmgChZh5d_hLfretfRdIeR
นักท่องเที่ยว:VPhvd8fed5cOf9hbhwgtffjSfA
แผล:VPgxg1fhg1lhj3iLjHf4g4jije
พบกับ:VPgIgHgyg-jOgVfDhQhSihj_ix
▁ตําบล:VPhlfWg1g9huhkhAgvgDgEhOiP
▁ทีม:VPhahjg7gciDhphHhlfhfvh4hq
▁กลาก:VPg_fgiWhUiDhLfwg3gVgHi4iV
ยง:VPk3nYnMkXhylejAjuiohFh1gJ
ที่ต้อง:VPgqgegDgBhxgxglhKhnhSh8g7
อนุญาต:VPiJhWjkjRgcjhg-jxnHiyi4ix
▁ด้าน:VPhghfiPhrhwh4grjPiSivh-gj
ลัย:VPgJhSf2hyiZiEgWgkfef-f0g2
ความคิด:VPidhrgjhvh-kvinmdjXkanjj3
จักร:VPgihme-fchbffe6fKdwd3d1dX
ร้านอาหาร:VPdIeOgteicofVdAebhBetf3dw
▁เผย:VPeOiOfihZiFhuh7e_cUckeChg
ลืม:VPgmfMe3f6kCfMg4epiRhDi2i1
ร่วมกับ:VPlXmuoskkjMlXjAlRkUjvmEjO
ศพ:VQkjixiog-gwh8iTgIeSdohwhO
ทีวี:VQhlhdhejce8gjhEe9gxgjgaiu
อนุ:VQh5g3hAfvhrg6gBgMewfVevg7
ขอบ:VQgUhahkhNg-hkgthLh7iBg2gk
▁สมาชิก:VQe3gReefWhAe9ePfVfUetfefo
ธาตุ:VQldi3j7iIjNh7iki4gyh2f7fm
ฟู:VQijhThjg0d2fRfdgDhlhwgkfo
ที่ทําให้:VQjAk7mnjuiojghTmqjkjCjrg2
ปริมาณ:VQpcmCnIj6lxlApSlfkbk8mtlR
เปรียบเทียบ:VQfcf7hbfxjFiakijpjPmjhwho
ยึด:VQktl6jFj1iMjpiHjriHicixjz
▁สาขา:VQg-gKg0iNhIhCgaglhSgfhLhN
ขี้:VRhPh5i3gAh2ghg_hIeAdegJf3
มันเป็น:VRhgjQjekoimiDisjdg1iBiMhK
ยิ้ม:VReciLiliMgrh_iRjkgDg1gUhg
ณา:VRgQjbhyfhhwiCg7iBgYf2fNel
เกือบ:VRgbf5faf0hmgLhlhNg5gzgsgU
แพง:VRh6h-fMehdSiNniioivn4jahH
จะช่วย:VRgSiPhyhJhEiThciLhhj8iqjZ
รณ์:VRjKllkyjKjJjvi5hrgNgGgahY
ดับ:VRjTlAlwjGiMjvizhdgVgQgWhK
เรียบ:VRhThriXiCgdjYhTgwiJhPibh7
ส่งฟรี:VRibiQiJiggchmhegliniKg4hM
นัน:VRf-jdk6iUhPi6hmiLhaf0g7iI
เก่ง:VRj-kke1iigPj9j3i7dXfdi5iY
เชียงราย:VRibhhdhiKeigTgofjgvhghfha
ฎ:VRhqj7jdh2iZjLidifgdfjhDg1
เกินไป:VRhogpgifLhGg6jRheiWh9hChE
การ์ตูน:VRgRgNe4fvgJfDe_fyfDfSe8g4
เกียรติ:VRhThihFflguiSfghcg9gki1fk
ครั้งแรก:VSffgvgHiDjsfNgthqiYhuiYgz
สู้:VShUjufEghjeiliehqekhfhBiQ
เทียบ:VSf4g0gigMjWhfj_iUh5jQg5hD
▁กรม:VSgbibiWhajyiog6iHg9gdgMg5
แถว:VSh7iygejriyjHfwf4k6jLjkiN
ดังนี้:VSfYhwhfgWiyi3iajciOiOiBhS
ก็ตาม:VShCiriXgwhliChJieiOhvh8hE
สมาคม:VSeZf7hOhxhkgdfiiyjqkOhxgP
เรื่อย:VSjjj2jij_h2jJhpk8kFkjmOi8
เอฟ:VShAi7jRhpg7fof0hnf_gUf4f8
ไบ:VSgijOjPjGgGgegIffhmi7dDdM
รับผิดชอบ:VSlnjflllNivkRhQngkIk9k5kI
ราก:VSiGk-kujLgZkugNjugNhbg2fJ
แต:VShui9jnh7imjDjThYf-gAgHia
ราง:VSk8lgixkpikhehIhfgTg1gPiG
มักจะ:VShQh3hpgbj1hdhTivh6iAhch0
ปริ:VShehGg3hXgsfsg1gMgqgegmhr
เข้ม:VTi9i7hmiEhHiBiFhKgLflgNgl
ลงทะเบียน:VTe_gmfhkBf2gOgagfivhThMjd
บันเทิง:VTgBjLiUgWhUhgeshFf2gJfWfN
▁เกมส์:VTgngggwhWhGfpf0fsfefEf6gz
รับประกัน:VTghhAicige9jghSiUi3kNhuid
นด์:VTiilXlzkZjcjAjKgyeueifdgn
▁ชิ้น:VTgZhHiSgJiHi7hQilgwf8g7gn
แร:VTjWnQk7jbhnjthNgQfjgNgihm
วิตามิน:VTiSjikugDh7k6gZibhpl-hngn
▁ได้แก่:VTifkwpRi1jxkPjRnAoLn4p-kN
สยาม:VTgZipjrjniBiHfue1e6fDhMga
ช่องทาง:VTkNhLhpmegggYfliClil6iljZ
เราก็:VTg9hTh1g0gXgsfnhYhxh9iEgz
กลับไป:VTfsfjfzg1gOgJg6gqfhgvd4e3
ถวาย:VTiVhHjKisgEiOjZhwgzfgiPiH
เลิก:VTfvjji1hshvkGj1icjLjehJiu
ซัก:VThmgEiVhwhNhEgSfYgbfyf9f2
ตํา:VThOkBjPg6ihgNiYgjfbfqiMh-
สมเด็จพระ:VTgfkMkghUg3hjgCfKfAcih5fi
็น:VTjDkRk5ijiGiWhkhifVfAfyf5
คําตอบ:VTiKl_mmlhjEmvk6okkblFjai6
▁recognize:VThxiqkVkSiTjejok7koj3kdhr
▁association:VTh4iTgzhuj3gBgNjohfj-grh7
▁นม:VTkei9lrhvilnXjagzgHfYhoiQ
กิจการ:VTiai3iOibhsiQgGhigOiNhJik
วุฒิ:VTjTimjxiygpiyiCkSj3iriUf6
▁นโยบาย:VTlGhykzigf4k8eJg-p0pfqVnE
้ย:VTgckpjMiBguhygrhWfRfuf3fo
ธี:VTjfjgkDjnjHjthQh0hIe4jfhd
▁drugs:VUizpViKgIihmUgjhWepjljokB
ทําความสะอาด:VUgIb_gedhgXfrd7dQfUfSi4in
ที่ได้รับ:VUhXjxiij7hmiwisjfiXiajFhr
ไม่เป็น:VUigjVlAjxjNj2jglXk3kaimhe
▁เหรียญ:VUdrgQgFhrhekAiSgTh_hzgHeo
▁ภาค:VUiriwiWhzkLiih0iZhXhBh8h_
บทความ:VUg2hsiGfci8iKgThpg6gVgAgO
เซ็น:VUgTjDiOjQhOiNh0hFh7g4hwg-
งบประมาณ:VUgqc8dPc_gekUkbgEjpj0qOpS
▁adjust:VUhYgyiXhkitgDoojGl_mrk5p1
นุ:VUiThsiOhyhbjrgQhZfTeyelfJ
ทิศ:VUhLhNgkhXgFgWgof5gXgdhahH
จาน:VUhefXjXgJgNf5eYgJgpgMhIfZ
บัว:VUf7fneGejesgWf7fYfUg6emeY
สร:VUhDjkj0jjhniEigghgsfXhlh9
การเรียนรู้:VUiyhIhFgRiqibjwh9euhMhkkd
กระบวนการ:VUqVohp1nnmUkOlppPjYjQopl1
บางคน:VVgYhHhlfhjqiQjenHj5khjdgq
ทัพ:VVf_gbdjf7fegLemdrd-eagfgt
▁ตุลาคม:VVh1idguiGhIevfnffekfjfLfj
เจาะ:VVi0jdhuh3gdi6iYh8htiUjNj3
พักผ่อน:VVgYezeRdhhthlgTgNiDjajSjX
งวด:VVgFgafxgqkrf_lFhHhcicjrlF
ในงาน:VVjjgdh3jtjXeeengrgZc7grfO
▁ตร:VVkKjCiLiLjDkBjWhyhZgClPma
เพล:VVg6grgSgMgGgKfrf3gTgchwhZ
ยั:VVjnlilEjJiXiYh9jWh-hXiBg0
พิษ:VVmOmmj0ihjOi8hNkvhckxiRjT
▁แนะนํา:VVgOgRgHhyibhrhwiCiwkshojJ
ในประเทศไทย:VVbegaf1ctiEh-goiTmAkpkBiz
ฮิ:VVhqkojwiKhZhdftf1fvewfkfx
ัท:VViekZkVhhg_jqiGitghfAf-fc
▁ครั้งที่:VVf3f7f8gfjCf9fxgphQfxhEgh
มล:VVnvk8nmkMisjYjCiRg1hFiniA
▁อายุ:VVgJgpgfhRi_hWhiiEhygkhrgj
ใดๆ:VVfticjZiKgtingdkhlOh8iZhI
ลอน:VVg7hyhyhAgahqhGhGgNgweYfu
ยินดี:VVgjhAg9hdgzf_gyiEghhbhmiC
วาน:VVfpg1f1f-iCfjgxgLekd8eBfs
เหมาะสําหรับ:VVhtg5hTgthdg4hAifkYj4igiS
ทริป:VVkAeueVhThzgafyf4ejeAgrhq
ทั่วโลก:VVfthXhoh5hUiZhMgSfyfnfJfY
ค่าใช้จ่าย:VVhifFgSggfZgajShUjOk1jEiO
ทอด:VVfOe8eHgGf5fYeQdafidedZd8
ไม่เกิน:VVhFgKg4gpe8fVikggorkXiNhq
▁อันดับที่:VWgxhUlCgOkGlrksmAoWk7nsk2
▁เส้นเลือดขอด:VWhkfpgLfKe3ebghfmgmhqiHg_
ค่าย:VWhmhpfAh9gTiBeVf_hdf8grgY
ดอน:VWiui4iGi9fOg3fRgtfvhDf8gZ
จะมา:VWiHi7ikjghEfKhCiejajBkzib
ฟอร์ม:VWhTiXhqhKgkjXhriQhCgogkhn
▁symptom:VWljmHmPoQuUoLn7qPg3g3jMjr
ได้ง่าย:VWhzh4ichnhThqhZjdidjMhPiu
ลัก:VWgxjbhJjJgIjMh5hcfTfyfGgO
▁๒๕:VWgSf-gkg7ghgOgAf6g5gNgTgM
ินทร์:VWfjiLiPhHgdhfgsgzgkglgPdu
ที่กําลัง:VWhvgjgSgahqfigZhWfFfNgrgM
ตรี:VWgahNeuhyiPg1ivfRdpdIfygz
นึง:VWgog-gzhAgyf5iWhHg4gugYgf
พระพุทธ:VWgmexgeengnf3kEf6jsiAjOin
๗:VWkwnGl6j3gymQlskQimg1j-jH
▁กันยายน:VWg_hOezhliUfQfwfPd8fBeLek
▁มิถุนายน:VWiGfhhFgeigg9hDfte7fBfDfS
กิจ:VXjKj0i8iohljTgIh0hGhkiWhN
▁นางสาว:VXhdeOhBiFfKeDf6efjBiQjrji
ไม่ให้:VXfwifi1i0h6iXhViwm_jLi7iK
จะทํา:VXgYhAhmiAh6gShViejNj1jukQ
ในวันที่:VXiHhDfbinnnhlfrh-jEfJjThS
▁ที่พัก:VXfRdsdre5f5fggKevg8gafkhB
ปืน:VXfoiafDhSgzgygig7hTgtiAie
ออกกําลังกาย:VXmmjKihg0h6iPiohggkjFiblE
เอ็น:VXiujZmsiihojIiZhvhOf1h5iT
ขนม:VXfni3jxjHgShRgThuhdhkiWiV
มาให้:VXg8icjRj3g0hGhIicjdjljGik
แอน:VXhgkfkKhuhzgnhMh_hHhdfuhG
ของเธอ:VXgQiqiehfjEfifDf9fwfCjNhc
ขับรถ:VXnHhue2m-jJgwf8hbfVfLe5g4
ตู:VXjPjIkWjTfxj4h3hogqf5jwhl
หนาว:VXkFh3i-jIj9iRibiGhWglgfgP
ฤดูกาล:VXiMe3gViaiNhGgjiPgehZfufl
มวล:VXkKigi8hihmhGhphogjgHf-fD
เที่ยวบิน:VXixgmgWhqgfhihfhFgigbgyg-
ผี:VXgchLdjhkfmgGh4fsb6cgcyge
▁คอนโด:VXfUfadCeuiUiDf3gQh7hFg3hA
เชื่อว่า:VXgMgogwgff8ipiiingvhzgbha
▁critical:VXhog9gWhNhilojjlHlCkfk_hD
ทดลอง:VXk9iij9kti7kdmBk5izlIiYjh
พัทยา:VXiRgUZFd7dcedeOfedGc9gnj-
▁competition:VYishCg1gzg1fzjBieigk2hchk
ฟี:VYh4h-hniChDgZgVgpgSgrgMgB
ยอม:VYfHjXhHhdgIiaidjHjPinivhi
รถไฟ:VYr5l8kgp6miizgkhIgqg3hvf_
คอนโด:VYdzevZ2dfhmhpgAe_hygRfsf0
ขนส่ง:VYubitiwoVhagPgghCgWiigAfR
โดยใช้:VYnLlenXlLjfkmkblwjck9lukQ
เดี๋ยว:VYg3jTiCihkRgVf_jGhzg2fyhR
ชนะเลิศ:VYhckokmhsiRjglOjmfVfskXhn
หุ่น:VYiSjOi3gTeffVgEcxcfdbd4hC
ตัวเลือก:VYf_e0dcgIgqgUhVhDm2oHhMi5
กู้:VYhzh9hOj4fxkdh9lbjUlvjKh8
ให้มี:VYjNi9lRjch7jAgVkQj3jJlHhP
มีคน:VYgEgWfriRjEhchikGfHfAgwgo
ทับ:VYhAgjgkgXgZfUgkhNfufAfWf6
▁ใกล้:VYgQggfTgjiWhaiBhnhohEg9is
แขก:VYfGhffNgPiNhfhqhUgrd_iYd3
ข้อเสนอ:VYiHkAjMkJg_j9immYqDppoOkN
เอาไว้:VYgagChThwgkf5gFgjiciciZhe
ในเด็ก:VYgSiPgqgShxkfiQi0ghdjithA
▁เที่ยว:VYhtgCf1g1hlgWgugNf0gjgthg
ไง:VYiEjlkNiYiDiHhnj_iphoibgk
ไลน์:VYg2ikhijyiqiGgxgOhbhZgCh1
คาสิโนออนไลน์:VYcjibeogid-g7fugqgiiohHgJ
ิบ:VYhOjiinhHhEirhzgwfkgtfJf9
มาดู:VZezgefUgeingmgNgRfjhUgGg3
โต้:VZiAjii3iggsiUiSiNf7gAfYgN
แต่งงาน:VZcOd1dNeQh2gnhdhhe2eMeue7
ซอ:VZgihmi9idgBgpfaf0hshbiZg_
การผลิต:VZlxiKmCj3g6hlhBgjgegIhPhu
ดึง:VZkwjqgii4gPiwhEhng6gghXhX
มูลค่า:VZjpiWhphsgBiFlhj1iLmHjOhI
น่าสนใจ:VZjcipk0gwhfjLh2m6jDmkjah5
นส์:VZg9giipg9f6g_g4gbgkfhgsft
นิค:VZhLizjFikgZi5gIf6gCgOgRgH
▁selection:VZfad3dTeygTffeleHkLk2gugl
เพื่อนๆ:VZfegWfTfwhcfNfjgQfOgHfmgH
ลอย:VZkDhufrhIfefkfzf3g5hcfegr
มาถึง:VZhUfhfxhSiLfchBg3hHfzi0ha
▁missing:VZgheIdfgnhae7g7elerdAcvfN
แห่งนี้:VZfreLibgZdCfjfYgwgqg2gTdM
แน่น:VZjQiniDgrhBihgnh0hDg5hThS
จะไป:VZjOhygbjIhufzgyiRjJjhkHiQ
▁reaction:VZjypqjVlMn8iQkNpRdUioc9hP
บุก:VZhOiufEiegtfrfshGiOhpjui_
ชีว:VZmBlRnPltiCiefXheiVjHhAgr
รน:VaiajUjVhpgOjhgShKhShKh6g_
ปฏิบัติการ:VakEjtgFjljdhhhAhZetfeiVkz
คุก:VagcjVfwgffPhCgifxgOecewgm
ย่าน:VahhfvhuiNiOkegsgxiNh7jpi-
สงคราม:VaiAiDhqhxkdh1gmgNgijAhSfl
ดีมาก:VahBh1gpiMfrjuivjwi6lojJhT
น่ะ:VagfhciHhvhIgwhWiJgigWglfi
ด้า:VaeZhefef6gahGeufSfce_elfk
▁selected:Vaf0fAgLf-flewe2ful3lGjBgZ
รวดเร็ว:Vaj0jthsi3hIhZguiehJh0i5iX
มีความสุข:Vag1f8hMg8hzh7i6mHg3j4kdkv
หลับ:VaiUiOiCjdi8hriLe9eqfCiFif
ของตัวเอง:VahBhNhYg8gffnexh9gkgAh5gq
ราม:VafaialCh4hNhohCfIebgniaiG
ซาน:Vagwhyk_lTd9gIh_gOiUhwgeg1
คาสิโน:VaejhCe2gufKg6fDf4f0gafnfd
ของท่าน:VahdhFiYhTfRgagqg1g-hKhtgq
ถือว่า:Vbfug_gLgDjSiJj8imiQiSiQh0
ประสิทธิภาพ:Vbq3oen3k-iFlHmQnPjQmKnUlr
้อง:VbivmBlrjoiJidhvg8f7figFhL
ถานที่ท่องเที่ยว:VbhLfpgefTg5hFf8gXgCgpgVhM
สารสนเทศ:VbhBhbheiuhdkshbiUgvkijeit
พันธ์:VbhmiEhqg0iWhDhFiRhAiVgggi
รุ่ง:Vbiuk9i4iCgth4gMh2hfh0iGfs
นโยบาย:Vbk5lHjwh5iPlNjLjNm3mxqVoY
บรรจุ:VbkDiDioh1g-gdhdgwhRhFg3h0
ส้ม:Vbg5fZiZe6fWeKgXd6cVcxevem
โว:VbhUgugAh5f-fKgFfTf5fld9fH
สุวรรณ:VbgxejguiWemevfHf0jchhlFi9
เกิดจาก:VbjFk7l7jOmDlNjroihih4iIgF
ทั้งหลาย:VbfbgMf0flgigAgGghhDgagqfg
ทุกท่าน:VbfufjhXhDfphPgDhcichxhXgk
ในประเทศ:Vbg-hOjGgeh6h0hNhUjKhujXhV
เยี่ยม:VciAjJhmijgeifiikCh-hwjZhm
ค้น:VcgzhbgLgmgsjWhJhWgVgmhsiM
พระเจ้า:VciujPihi6hNi_j7hRhEfLeZgP
เสือ:VcheighOilf6gehcgJe_fqfrgI
ย่อม:VcjgkHlSh8h4j-jfl9kwkPiwgv
▁ตอนที่:VchDivi9jjm5gbiskbiNhwikih
ช์:Vch_h0jEi2hXfxhDgegng4fjfo
มั้ย:VchekgkAjIjEh9ibi8iNidhAhR
เพจ:VchWgSgRgqgCg4fEh7fWfNhYiH
โชค:VcghhpdmghiDgwhhhLeoh6fpiK
มะเร็ง:VcizjFgejbfJecfsfrgfiGg3gA
พงษ์:VciRiAg8gUieg8f1j5iKiNhcg-
ตั้งใจ:Vciegfg1fqfNivgPmAmIlNq7l3
▁ปรสิตใน:VcfDfugPfpg0gTgWfceJeAeIep
ระวัง:VcjEgleWgil4iFikhJg9i8fvl3
ใช้บริการ:VchPe5echkeEg_gdgMi0k2iliN
มั่น:VcjFhpgKgngZiKg1gzf4fbhbhu
หนึ่งใน:VcguiVhWg-hthGhziEhThuhMgZ
ํ:VckSlnm1jliIj2jzkghXhYikiZ
ขณะนี้:VcgBh1fmh_kqgziCg2f3e4e6g3
รุนแรง:Vcj5jAeTfmkbhLgukGflf6fqfL
อุดม:VdhwjmjhgTfzhFiMiVhIh2iCht
ยื่น:VdhjkAiklAhTjxhtjRiDifg3iD
หิ:VdhyhIiKhIhpfvfqeZcmbvdPda
หลง:VdiVjdh9j-g9gJhkh_iXiUkjif
เปลี่ยนแปลง:Vdk9jbmnj6iIiooYkgkxm6kWkH
เยือน:VdhxgzflhYhkgihmgyefe8hWgr
เผยแพร่:Vdh-hIh5jmiHhhh5gfgHgTgQis
เพียงแค่:VdgPhRiFiYgsh0hJiHl3jziLhW
แนวทาง:VdiHhqhJiEiqiShDjJjSj2knlT
ห้องนอน:VdeYgggMgUhEgWioeVfVfTjrjM
ยว:VdimiWjpidg8ighWhMfUfrgFfv
กุม:Vdg_iehbh8g0hJfNgkfPeogRfb
สร้างความ:VdhFg2iug9gZg8gwiVgZgZiEgn
ฉาก:VdiDjnhVknkog3dxi6iPg0i6gl
ฉาย:VdhSkMhsjJi0hHg3hQhLg7jbhy
รวย:Vdgjl9g0g7ePj3ifhhiLkik6jk
ไขมัน:VdpTl5nShYfGi4iViChykljNj9
ในเรื่อง:VdgXiNgsg6h8hEgci5g0hlighM
▁สูตร:Vdg0iLhhhWjlkpjijChah3jAkD
อภิ:VdjImIk7iAhfk1jDkthIhrjEif
แตกต่าง:VdhOhEi2hEhyh7k-iCi1ksiAg2
ั่ว:VdjxnKoIlghujzi3jChdgwgRgw
วงการ:VdhbjkiMhdh6h_fMiOh6hQhxfZ
ผลไม้:VdmRlvj5jgidhZgmitgjh3c7f6
▁receptor:VenGx-qkuhjtjJmIo4j8lCoImW
ก็สามารถ:Vegbi4h0h0fmgcffjEjVkihwh2
ทั:VehRiEiOhfh-iZhZiCggfvhOh-
เทศกาล:Vej5dWhqe8iFe5ikjcgec7e0fa
การแสดง:Vekblukem_kelCkcmCiLg3jNio
เนื่องจาก:VehfjHj9iRiKiahtkkjOh0hrf4
▁ล้านบาท:Vefhg-ewgXeDhcjwhyigj3mxkw
อยากให้:VegegugeiRhEgKhKi9ich9kYiZ
ความงาม:VegRgphhd2gTfpfgfRg0h3hriN
ความสามารถ:Vemjkbj-jyixiaizmglOkKlUjG
วิชาการ:VeiKgpiWgIiKkdhph_gKflhGgh
คลิก:VeiAj7itjTivh9hNimiPiWiqiH
เนอร์:Veg7h6hrgagSf6fpfOfkfig1fr
▁practical:VeiJgnhWhkhBkXh0iugOiUibi9
๊ด:VefykZkGhhftiMhxglfGexfQgT
ถือเป็น:Veg4jCkhiNi6iwiZlGj7jflaiH
เจีย:VehHlblQjafChSgDg8fkgCe2c9
นุ่ม:VejljUkEgafFhnggikfbftgpel
สงบ:Vehngugmg8hqh1g7h5hMhYiwkt
หัวหน้า:Veieiqg2h-iXiIghhIeteFj0i6
นี้จะ:VegojAjUjKg2gPinhVgbhZhdhB
นู:VegDh6iugnfaiNifgpfvekghgX
เวียน:VeiogthZioh-gehfhXfphKfugP
เน็ต:VfiRiLhfkOfifOfqgHhJiTglhO
สตาร์:Vff8gIefgEeVhAcqdsfje8eBdT
ในวัน:VfkGg-iZj8l6hWf0iLj7htjWgl
ในร่างกาย:VfpHpapokWmJlNj3i0hVjHlbjY
ที่ทํา:VficiXkLhyiLiOhujdhIhHjai_
อีเมล:VfiyiKhTjjhshvgZhwg9hRhMjd
บาน:VfhghhhGg1f-gSgyhAgkgNgTga
คริส:VfgVftfugEgsiMjzg-fPd2dhdz
ศา:VfhxjEjji7h1h-gbhihXgshbgg
ลดลง:VfjrlTlgioh6jisbjLiRj4ghja
มาน:VfhOioj0gzhlhniDiMhBgYgshl
คุณสามารถ:VfgahHgwiPgZgNf7g7hthqfugw
ฉีด:VfjFjvhPiuf3gVhZgYhDhDi8kR
ยัน:VfhklxjNh4iDl8hUh9fbfofhgI
คําว่า:VffohyjugbjChzibkriuiSlDgl
มหาชน:Vfj1hThagLgUiEhChsiCimkhk6
เข้าถึง:Vfh0h6gniZhGhHgoh7kEjTkXj0
ทัศน:Vfg4g-hdgmg_hagVioinjUiIhp
แฟ:Vfiwh0iGiXgsimgXiKg4hiflfq
การณ์:Vfh5iHhRgpkkisinjbgPgShXiI
เสียชีวิต:Vgi1jri6ilkqkNk5j6i6i4jMk7
เขียว:VgjtkDkLjZhOiXiXgod-gag6fS
แปลง:VglHiok_l7gcewo2gSgwiAf_iR
โดยไม่:VghShAishSgJhwhch1jAhMf7fY
ให้เลือก:Vgezede6fxfzf4fvf7mBmpijh_
เปล่า:Vgh-gqgtg6ghg5h_gviWgbfWfl
คุ้มค่า:VgkFhuiPhgfOjxk3mHjTnCkCiO
เครื่องดื่ม:Vgi2iIiefNhXjGgggNe1g1ftgc
เข้าชม:Vggde8e1g8g2f1fsfWgWgegHhc
ปร:Vgifixi7hrhxgxhOhrgtgqiPiV
ซอง:VghkgsgTifhefbf-gUgDgif0g1
▁แนวข้อสอบ:VgiFhKj1gBjOjukFlDlPktkaj-
มูลนิธิ:VghBhHgzhkf9iYgbi7f_g5hGg6
โอน:Vghoh_hpmXhHgylCfqiIh1fzh4
ศาสนา:VggOe5gLeYe5hOiogwhSg0fng7
และมี:Vgg-fqg5gigHgWf4hbhvhkf4fC
ในราคา:VggaikiyifgVhcj-iZkilLivhc
ตูด:Vhf3hBhViDhci1gthmfFfEgvgQ
แป้ง:Vhf9iNj1gLebibfSg0jDgfi5gy
อยากจะ:VhgXfvgYgzgMffgvg7huhQhwhd
จะถูก:VhhrlMj4j4ifioiniokGjbkRjh
จะใช้:VhmqkynKl4kFjrkXlvl0n_oXmC
ปรึกษา:VhfXede8iVgVikiVjsjhmUk7ks
ทักษะ:VhifgLgwiWfVirgzh5iFh4gOg8
เซลล์:VhoanSlTo7kAjwish1hDhdjchS
แม่น้ํา:VhnugAirkKiAfCihgtehgKg8fr
การเปลี่ยนแปลง:VhiVhliUiHiohRqNhlgrkdgNk1
ความสุข:Vhf2gxgtgDiUiDjnjmf8ixinjn
บุรี:VhfKgMfvf5e3gWfbf8fOgSe7en
รอด:VhhLk_g2h7iWjOjAgGengtduhW
ขอนแก่น:VhefgDd7e5dshocffgcsaBeqcY
เพาะ:VhjPhriziIflgohugmgvgIg-hI
ไม่ควร:VhgWgFgBfxiqhcgshVifhvgugu
ธน:VhiMjKi_hvhnkXiggRfxfiith5
ความจริง:VhfohdgVgghAnajojhf0hYgghj
ประเด็น:VhiIipizjElXnQicoxjPiclXjH
อํานวยความสะดวก:Vhgqfjg6g8fOiWg0jPmumZlqki
เข็ม:VhiFkIiNlFjUj2iCh1gziKhqh1
▁มกราคม:VhhMgmhRhDh4fugog3gefOhKhh
ยาน:Vhk9lwkjkEiIkGgXjKg-f1gtgD
มือสอง:VhgnfLgAhbhsffgZfkg6hnfHek
หน้าจอ:Vhi0hBi3kbi_hFhfiwkJjUlPj1
ดูรายละเอียด:VhjOhvlxicjbmAi8m3n-nqpak0
ปัญญา:VhhoiGhfhXhwhrgZixfqhBg7he
ดูหนัง:VifFfscahtf7f6dfeogah_gTfl
▁มีนาคม:VihLf_fkgxirgSfdgdf_e-gthF
เมน:ViiAicjLhhhFiBhJhXf5e5hRhQ
▁conversion:Vii0gsiWjTfaf9oAgMg1iafshA
พุ:ViiuhHgah-fxfKhcf2fRfafYgZ
ผู้ป่วย:Vihsg4eVgJkAj9hBhxgliBmIi_
นี้มี:ViiWi6l0k8hzi1hOlajNiojif8
สิบ:Vij-lSiajkiehLhgjahpi4iNgz
ี้ยว:Vij4kDkjjsiXiniaiXgSf0gshc
ยี:VikgnGnhk6jUk3h0jXhZhyiOgd
ฝรั่งเศส:Vii3e7jVgUd7b7fodzg-eFeQe-
▁พฤศจิกายน:Vif0ffgff_g9fMgCf9glhHfbfj
วอ:VigNfrg_gOgbgJgdf9f2fle9ft
คําสั่ง:ViinkCigj7j1jQjEjkhYgClVlq
ซิตี้:Vih6iehEhSeMkVe7gTf8frfjcV
โพส:Vihwf8gwgrfTeQgFfLfdd2e3fN
ฮิต:Vjgqi2gKf9hKgyeXfYgKgZgRfq
รวบรวม:Vjg9gLhff8hLh8hmh2h1iXirh_
ปัจจัย:VjiGkGiEg4kanQkJqylglfjRis
ิ้ว:Vjg7jvi5hMgOhphkgTf3fmfzg_
กําไร:Vjgii7d4htd3i6kohGhclciPl2
ไว้ใน:VjhRg7iOhWiag6gzgahogxiWhP
เป็:VjhphohshneGfzg1hKgfh_f5gK
เลยทีเดียว:Vjfofqhye_fLfufFhMi8jUjqgX
เกอร์:VjgWhogjhSgOfCeQdreDd9dndU
▁แขวง:VjgbgkgjhlibgZgsgThCfohLh8
ธุ:Vjhjg6gQiBgiiNhnhBf2fTiBhc
หุ:Vjgwh_lRhfehgmhSjTh4h0iLf8
▁คุณสามารถ:VjhDh1hkiWgXgrgCiRhtiEfzgn
ดีขึ้น:Vjhxh0hZf-iKjXkvjRgujHi2jd
เทียม:VjiqhoiPhueggZhWgBgxgxhKhy
เติบโต:VjmSlBl5ifgHi9lxk_f2hXkaj3
กระดูก:VjhggChkfMhNi0gmgHczeKfVdh
▁พฤษภาคม:VjiVg8gng8hEhPgrhggAgdgUgT
พรรค:VkkcgXiOhGgSjgfJhJhriPh1gP
ไวท์เทนนิ่ง:VkiciXjRhTdyiCiSgBfMi3g0hD
กระจาย:VkjChog8kqgRf2haf9gag4e2gG
มาเป็น:Vkg3iXh1hdhFgOgdhwiwi-kFiH
กุล:VkilkOkPjXhMhahQiugeftf9fL
ใ:VkhQiviQi0hmhahqhDgzg1hrhn
ขวาง:Vkh2iyiTgvhDh2gYiliuhUiMgM
สะพาน:Vkl0dXfJncfxbzgndTgYfhZWd_
นาฬิกา:Vkg0gRgzkaoLgNi7gJgDfvfTjj
▁กุมภาพันธ์:Vkgkg_fTgQi4f0f_gtfWf3frgy
ขวด:Vkk8gUi_hThQhWg9grfUfRfHgd
ผู้นํา:VkmplykrkZh6jKf7iNe2e1lojo
มอ:Vkkbjrixh2ibhZhBgHfwfkhJhq
เนียน:VkgOj9lOhTgwjNgagqgmgnicgc
เทศบาล:Vkiid8f6gfgMhFgxf4fpgzhNit
ล่าง:VkhojAjWjHhkhnkgikiahigziN
แอพ:VkkOm-mbl6lTiakyjykHkTkMnK
ทอ:VkhpgYiFhWfngcgqemfpehgWg3
ผิวหนัง:VkjKkxl5iKk-g2eHgmfOegiRhA
เข้าพัก:Vkfof9eZgGg3hmghgwhbhFhohI
สังเกต:VkkqkFiAjAoMm-nwn2ibkEianX
ถอน:Vkf4kEiUh0fPmukPi3lKkmitiS
กอ:Vlg9lzljhbg9hIgFiweSfzemdX
ความเร็ว:Vlnykki0k7h8frh3h5gXg0hSim
วันหยุด:Vlf3eGe7eShZgyhIgoiUjBgAg-
ห่าง:Vlh3ioinjkiRilkQh0jSiyiXh3
ห่วง:VljQhqhTiHiFizhQjPhejGhbjh
หมายถึง:VliFimlJjwjbiOl4kWimiokWhC
พัง:VlgufnfQgLgyf2fnhKgehhgqf5
▁แต่ถ้า:VlgUiEgshGizhKiGjgkWkghFhq
สมาร์ทโฟน:VliYi1ieopiqfQgIhyi0iRhllB
อ่ะ:VliIkvmSkOi_hyi0mgkxijixhB
คัดเลือก:VlhHgIfug6hvgOirhYpNnikGjh
พอดี:Vlh1goh8hDi3gKikk0nKl0kejd
หว:Vlh4hBhvg_hYhTiahOgrgcgphT
ประทับใจ:Vlhzh8g4h0hmi0i9l2hjj-kziv
สถานการณ์:VliXg2fahnn9klh_mmiljJjPj7
ขุน:VlfuhCgzhSexgFf5fifufbh0gX
คําแนะนํา:Vlggfghkioh7jvigjhlumRkSk0
่อง:VlkinYnjlZicj5kChnhDhEhXhV
ผู้บริหาร:VliThShVg5e6hIfuhTf_f1j5il
สํารวจ:Vlh-gLgCgxh8iJkCjTfRgegRjB
เจน:VmlhmplcjPiSiChlhEgGg9hog9
ในพื้นที่:VmktdfhAhFiwi9gyjglcjznqkw
ผู้เขียน:VmiXhVkQhKgzixjqltlKkOkKgw
ต่อมา:VmiwlBnQj-l7hDenlxjohjldha
เวที:Vmg-fogbheiAh_gPhYhpgQivhG
ทวี:VmibhPfzhDhLhLh7g9frgEfGfY
เซล:VmmflslknriNhohyhXiFh9jVhq
มม:VmjCjPlChqhqiMjliYhIgtjBhG
น้ําตาล:VmiWmGovmDigh2kTkPgIhzgVh_
๊ย:VmjTl0n7jJh3jXhijshjg8iEhG
สปา:Vmhod4gnfbetgScxdWgvhsjYhb
การประชุม:VmijiehMhTkAj-h2kchDh_n1mX
ือก:VmjplLlvj2iIilgwhFhBf_fZfy
ไหว:VnjnjbfAhDjeiJixi3evgGdweP
อธิบาย:Vnj3koqAlijmoHpytkkbkPkMi6
จั:VniYj4iviEhmgdfThGhFf6gTgB
ช่วงเวลา:VniOgNfMggpBghiQiLiDg1imjB
กํากับ:Vnh9l2khnljnjPilkIjnhVmolZ
วรรณ:VngJhdhweJiSf3hghdgqh6fygE
ลอก:VniIi_kBi7j7kciwh5hKfffQgi
เกรด:VnhhhfiLhRhJjAizi4kGkFi3gH
ซ่อม:VnhEeYgfkJiPg5iSghgPhthBj0
อัด:Vnjll6i0imhciijTiVhDg2i5iP
ความเห็น:Vnfig-fUgUiIiMhri9gPhShEgw
เท่าไหร่:Vnf-gogJhKf4gLkWgbhVi9iCiR
เดีย:Vnf3jKighThKhafahcgOg7fofr
เรียง:VnhejKhNiAjKiYhohthChyhJg5
ชิน:VngBi0jzj9g0icehf4fHfNg8ek
ตื่น:VoiPiljPjwhIhRhMgDgRhQhIgK
อัตโนมัติ:VoiQidjqjfg0fqgigkiyh6hYiw
จัดทํา:VohcgYkwhGijiuhfjDhmgikskh
นน:Vogfh9i5g7hliNhchDgqfThJhI
สกุล:VogQfFetffhNfaj6e1fngMe_fz
ชําระ:Voiehei5iihIjSkOhmi-ipi8jj
ความหมาย:Vohkh0iyhojjhXmrkMfCgyheeu
ให้แก่:VoixkYl7lJfejWj-k0jqiYi7hA
ทําลาย:VojOj0mujNfqgogjirhTi5jxgW
ของเวิร์ม:VogThzg2gJgDiNfkg2fUhLffeR
เสา:Vok0h-hgkognhyh2h9g2fhgZgn
ฝ้า:VojNkslfkJffjbfukckdkji7g8
ภูเก็ต:VohVcneXfUabgTeId2hMeJi2hg
เมล็ด:VolhjzmcjliOgphriwhfikgcgN
ใกล้เคียง:VogUgCevfWn9hAivihexfSdrjZ
เก๋:VoeVfWerfzeRfke_fsfsf2eWfF
สั:VohShhjNh0iBhHg3hphIgLiMii
ทราย:Voh8dBhjeigAgpftiEg1hChxhB
การ์ด:Vohsjvgmlefbhgf3fpjKh-grg_
ทดสอบ:VojhiDhNickUjTm8kJhYi7fri8
การดูแล:VohXf8gofBiziMftgagKiQj1l0
ออฟ:Vog-jAh8i8gOgpd4f5hLhqftfj
ทั่วประเทศ:VofPf1fggahnhifkfNgyghhdhW
ทะเบียน:VofogVephOjHjThbgagvgfhoik
ตั๋ว:Voh5gReWibgXhwhQfnhDhHf6gT
มัด:VohrkPh-iDhii9inhegxhFf7hF
ไน:VohsirjjjJf3iJhIfJhfgyf1fh
▁observation:VpkLhXh8hMqjmonKoRhdili9pA
ที่ตั้ง:VpiPhehYgwgGiNgyhgiDhCjnjL
แจก:VpfohMfSjteef2gsf0jUjYfNdN
ล้ํา:VpjqmXoxkogCj0iviviPicjAhM
เสี่ยง:VpiIjefshOgrhljcjtjGnCghjw
วางแผน:VpfZc7dze7hZgGf5g-khmFrvq4
แตกต่างกัน:Vpgzgsi2gyhlh5k9j9kwmdj4hY
อป:Vpg0gmgsf-f_f7f1eienfseagb
ผลกระทบ:Vpk_lHlEjHohlio9tFl6pdkMl0
หลวงปู่:Vpdib9bifNeOgHfceZfMemfSgg
เบล:Vpj_lli8kBgZhZgWeZgLfmfrd3
ผู้คน:VpgUfie9frhWgnfMiifDexhJgY
▁ขณะที่:VpkijKj5iFmQiejnlvjjhPlViR
กรอง:VpiShLh9iegHfrhngbjZjFgbhK
วิทยาลัย:VpiBfWgkhwgdg_f0hEg3gpg3fE
ยุทธ:Vpiel3g7h9f_hQfIgYgDh5iriN
สิงห์:Vphnj-kMkgf3gFgCfwfjgehEfA
ย่อย:VplllSo3kBjflJktk5jkifkkhw
ข้อตกลง:VpfyiCh8hvguimiXjik8kziah8
หรือเปล่า:VphEjYjdjNiphpiLi6kYjoieho
๊อก:Vpg0iyh6hSgJhIfhfEfIfWe5fq
ฤดู:VpiKfDgGgljggWgChkhwhVg9gM
ฤทธิ์:VpmJvymHjvjMkllTmXgnkGjDjP
แอนด์:Vpj_lpnWiniUkRhnjOjIhSiphd
คิว:Vpgghlf0h4hjiagMgsgafohIgN
เมา:VqhMjMgJfzfzhhh_hmeWe6fkgK
ที่ผม:VqjoivkYishviuhNlWjfjCj3hV
เหล:Vqjdhvi9h-h4ieh3h5f1fQfage
found:VqhHh4gFhCf0hVhyjNgEg9g7hg
▁เมษายน:VqjJhNgwg-g-glf7gDgJgHiZgw
▁associations:VqiSigiSh9jyiMgCmmi_mTiQi2
อย่างรวดเร็ว:VqhWh8gHgphXg-f6hYgug6hkhO
▁objective:VqhhhthHhldKh-hgjOl9kYtBoq
สห:Vqg4g9jog5hmf_f8dve4gVcVc7
ขึ้นอยู่กับ:VqgQhhgwgNidigk1kDi4i1haho
ก่อ:VqiQl7jnkFjbhehkmRfGfygihs
บุตร:VqgIg9hVfYfviyhZhYfgd-ejfT
ตามที่:VqgViTiNgsh7jpi5j0ifhYixiH
เยาวชน:VqjvjmiwhRf8guiWiehJiLhlfk
แลก:Vqi1hufEmYgTginJfviIl9e5e5
การออกแบบ:VqgzeyjQhcdKe7fkgzjIj8k2kP
วิล:VqfBgHeOhrgcf6fUeWf0godeeu
นนทบุรี:VqeNbtb0cud6gxc0eyhKgfjBjP
สถิติ:VqgdixhShxkymumki_fshCjPlm
แผ่นดิน:Vqjtgkfxg0hEhRh0flePeEfhfs
สร้างสรรค์:VrgxfGhSfed-d1dpgPecepf2fW
แผนที่:VriMgKhUkBhNh_g8hEikirk0lp
พยาบาล:Vrjqh_fwiEkNmCgNhFhskonpl8
คัด:VrgDhOhZgTgSh9iCg9jEiFgwf-
รุก:VrhQkXgCiCebf9gGgXgriGjXh7
ล้ม:VrfUh1fdfjhJkaiRj_gBiYgihK
เคส:VrisjEidkNj0kNggkoi5hPhlgb
ผู้มี:VrglhFgygZg-hQf0iMgofZhogG
อัพเดท:Vrgof0fggphSgnjofLfYhsfnkc
ลุ้น:Vrhhjif1ioiLfwixiuhzjuivjH
นซ์:VrhGibihg3hNiahyhdgOgAfve_
ลดราคา:VrhhhgkLiPc4f_j6gJkulfj-h0
ว่ามี:VrisjHkdjMjViyh8lhjhkyiyhR
เคล็ดลับ:Vrfzhggcgpi5ikiyijhfiBh_lF
▁symptoms:VriRhqh8jJocjvk7mHgcgOg9iK
ยาย:Vrh8jpidjmidg9hBhmgVhDjDgR
แข่งขัน:VrjJh4hLiFiogziRi0ihjzj7i8
จัดงาน:VrhAeVgGhMiSfXe5hoguelkPif
รํา:Vrg1iSkVhJg0iDhwiig7f3iUhX
ทางด้าน:VrkPk8mEkHkCjpiXlEjBjMjmh5
ป่วย:VsjUi0g6g_ndmyiZkNgAhal5jB
ปัก:Vsg9g3e6gHfzgLgphngLgtjDix
ผลการ:Vsghj7h3h_jvlPn6j0exgmhxj9
ต่อการ:Vsifjni6h0iKjFiqkQjLiDihhp
จักรยาน:VskzhEiHjxghg1figQfCgbdud4
ลิ้ง:VsiYi0jNjrisjfhMiziLjShQhr
สงขลา:VsgVdadKfxfMfGeScZfve1eaec
โดยการ:VskzmgoCkmiRjxjPiqhriEh5ht
แทบ:VsjEjtjhiyiiiyh1iyiMhpiMhd
ต้องใช้:VsjahbhvihjJhoiXiWhiiPiqic
ระเบียบ:VsgiioiQfyjrjHgWi_nXlGl8mU
พลาสติก:VsmFgqh7hPfzfqczgThNhIgdgQ
▁เข้าสู่ระบบ:Vsgeg1fsh3i3fHh1fseSe0fijW
สะสม:Vsjrfzg5gNh0g0iAhDhziXjEi4
สู:Vsg5g5hjhufVf-gdfNfofghSgr
มีประสิทธิภาพ:Vsr2oEpwnhgmmOlGoBjamfpqlo
ในชีวิต:Vsk3ghkwkdlEiHf5lvkLlLmEh0
ครอง:VshPkEhehgfIgghffrfWgBhzhV
เห็นว่า:Vsg6h8hYhOiujDjQj6fvgeg_gz
ภิ:Vsi8jYkwi5huixg7iyiNh_jhhq
ของพวกเขา:VtggikishWfrhrgVjahtiJiVeF
็กซ์:VtgyjJhPiWh6g5hcgsgPgSdXfV
รบกวน:Vthgg5hZjQjChZiUi9j4ibiAjZ
▁กรกฎาคม:Vtjeixf6gihZhhi1hngZgPgyhY
เดิมพัน:VtgphteMiJeWgmirhVh5mFhwjm
แปร:VtkQkIjtjlhsijlujBgWg5gUiG
การตลาด:Vtj8jyjOjxfVhSgJhahFixjWi-
ให้เห็น:VtjRjmjejZjbkAi5k2hphCjBhu
ฑ:VtgFiOhoh9glh8iAhKhDgwhhhd
ยอดนิยม:VthYikgveohdhyg5jwiNkKkWjv
นั่นเอง:VthxkjksiIhzjbiJktkCjfkdiE
ย่อ:VtiIiEjGijiKkAkRjgkKiriaiK
ทําอะไร:VtieiQidj3kCgigujbgth-nMmE
แข็งแรง:VtkFiphzfdfoilehhXeMhPgLgy
ใหม่ๆ:VthCfth7hLfxgZhNfdgHh8h9gw
เล็กๆ:VtfweIgRfhgoevhRgFepe8d5eP
เกล้า:Vtfjifini7iQiMfIiyhwhBhMgf
ปั:VthkhuhAhbgNgFgQh_gkhRgIhy
หญ้า:VthwjikTg0eogbe3hFcefMdteD
ย้อน:VuhChoidiAh4hkhshngEgWf1f1
ภั:VuiPh-jGg8ftgcf4huhGiNgTgn
ธร:VuiHiEhsheiJh6iLgnf-fdiVh-
อักษร:Vugrh-fmgAhvfxg3flewcbcydQ
โครง:Vui0gTidjEfrhFg7iHgmgzheiW
นั:Vuinksl_jNhpjqjsjii-hljUjG
ได้ยิน:VuhqjYhxlZjYjYkHjPgUgdjFjH
เคลื่อน:Vur8lTjyn2lMiFjph1fVf5hbjP
แห่งประเทศไทย:VugphDgPhIfxf6hJg0hMhGggiB
โฮม:VugsgJjIh-fKf1eAfygjfyhrhG
ประกอบด้วย:VujIkGlHiEiyjNiMj4ipiPjRhr
▁ถ้าคุณ:Vug_hXiNh0ihhRhsiJkXjCg-g3
ม่วง:VvhmiKg0e-h5fVjSf9fEeaeshO
พูดถึง:VvgWf3g8glhOgXgDjdhmiriJgB
การค้นหา:VvhAfffefshLhWhfh4huhohsiz
ขวัญ:VvijiSjUjSgeiagAkGiZigkziU
▁หางาน:Vvf7fIffhahXfegffifggPf7iS
ฮั:VvhEjXivhQfVg0gVfoghg1gEhr
ธง:VvkTini-mVb9guhffgjhi1jPg1
ุ่น:Vvk1nHowjsh8j1iWiNhGgih-g4
สาวๆ:VvfseFeNfPghd8duc2gjfziZjA
ศิลป:VvgSfNiSgKdqdHeXdvfheEfyfi
บุรีรัมย์:VvgYjHjLfae6ivh6hlgkhHjogu
▁ฯลฯ:Vvg0hpl6hIg_iVhTkYkoiKi_eR
ไซส์:Vvh0hCjKghfNgUipfpkFkJiYfn
รัด:VviMk2i2huiOjgiqiwhLhegwh9
ถัง:VvmkhmiBh4f8hnfxgTe4fog6ge
ปีนี้:VviDgUgei-gqdugufti0fAjOiI
เปล:Vvk5hXjhh9f3f0g4g8g4g8hjhe
การท่องเที่ยว:VviWevfCgXe9g8iKg0glhVgxg-
ในเมือง:VvgmeabvhCdhgWeLeHemdsetaY
อ้วน:VvjPiKi6e7bhexkLeieee-eFc7
พอใจ:VvgNhHgzgHhCjGi2j2elhhikjJ
หนังโป๊:VvgIg3ewfDeqexekeRfCf1e5fJ
เมืองไทย:Vwericecd2gof_fAgGh6iFjHiB
ของเล่น:VwgDh-g-hSf7gpfvgLfNgpfaf-
ตะวันออก:VwjejYj2hFhhhMhmgQeYezdyhD
บัตรเครดิต:Vwf1hxhIitcrk4ftjTnpl3iLfF
หลอด:Vwk4ihjejwiihOjsgihJg0hxi6
ตลอดเวลา:Vwjughj9i7h9hrfZkPo5m9jzgn
สว่าง:VwlRg8kelggBhfitiJlRkSi1iL
จะสามารถ:Vwhxhtg_h1g5gigxhtiki3hghy
พร้อมส่ง:VwhmhhgvjghWgUhzgZgAhAgphf
การขาย:Vwg1hsiOkwgWjOinh9hph1hfhH
คุม:VwhMlAiQiiiYitiVhbg4f0hckh
ของประเทศ:VwjrimlihEgsjgiThzkXi1lGfR
นวัตกรรม:VwlHi_lqjhgJhMgqeyf6kahWkE
กองทัพ:VwiiiVgZhrijh6fIe3d4fohljN
โครงสร้าง:VwjehOjGi4hih-hujKfohLf_hq
เยี่ยมชม:Vwf3eNdregh5hAfdg7gJhwglhn
หายไป:VwhXg-hGiQiSeOjsevdjdzcBg8
านุ:Vwihkak2iQjJkKiai1g3gEhJhJ
เหลือง:VwgzhxhThqiTg6iJgHeWeJbxcb
แนะนําให้:Vwgphhh5jgkNkai4kmlfn1lQlJ
ไปกับ:VwgchWgHg5hbggfvhWguhJhvh2
พรรณ:Vwhqgugve-hShKhxiQg0hkiLiC
แข้ง:VwfWkBgigkdigzfkhNfThwgIdY
▁คลิปโป๊:VwesgqeyhGh4iRgahieue3dcfU
▁metabolism:VwtkqkwRrAf_hYn-izjroikthK
รัส:VwhZjijbgmfhiEg-gqfZfuejdA
ฝา:VwhfgXiAiahGgdgggffEfLewgL
เผย:Vwf4jKg5jogSjMjogsfQe2fdhy
รบ:Vwg3nZhfhFhzhmfYguemiMfrfP
หมายเลข:VwfFgUgAipixjHiigQieiGjDjD
เกณฑ์:VxhgithjhLjSkCmimSs0oUmijt
กระดาษ:VxhEgbfQe4gmgpfxgpghgVgPgY
ติน:VxhkkMj0g1giiyg2fsd7frgTfy
เนื่อง:Vxj0lek7iwkKkVh0mkhghBi6hm
กัด:Vxe5h6frfxgZgkgNgrf3fDgCiX
เชียร์:Vxj8iMgBi3gSiRiPhteFevgrhA
ผูก:Vxjmj4jOjllCicjtkniKkChukA
ติก:VxiFjMhii4hchmhHgofzgZgkgd
เหมาะกับ:VxgwgwhBgqihhFhzjOkIlDjlji
ปั่น:Vxpykdmaochfhsf7g9erhZeWdr
เหรียญ:VxdqgZeshsiZkIjRgZh2jBgZfy
การบริหาร:Vximh4gdgth4iVhHg0f0hmjgl0
ก้น:Vxf5gLiYfSgmhQhEfFd0eHh_hp
ให้เรา:VxhWhNjDkGgXjGiti_kWjlj5i3
ระเบิด:VxlEiehciIf0iHf2j2gyiKg1hG
ค่ํา:VxitgdgokBh8giiVfQg3fmhvhO
จากปรสิต:Vyfsg2gwfsgPiBgBfzeYe8fjeN
มันก็:VygPhsg8hsgXgmgwhgfVgdf8fs
บ่:VyiKlJmGjbhYhYhvhug4ejgShP
ัช:VyjTnmoIjfi_k2jpkBe9fwich2
โดยสาร:Vys2nkjeo5lciQi4j2iZifk2j7
ได้แล้ว:VygIhthLiOghg9hBgegDfrgwhC
ยังเป็น:VygXhtiVhigLgMhKhdgnhagAfJ
ยี่ห้อ:Vyishvk4jSiDh9hhhfgziugvgv
เทียน:VyjsjYifjziBhqj0hVgSgAhqi8
วาย:VynCnaodl4hwkThvkUg_hhhFgw
ศิริ:VyjQl8lekHh4jRf7iIgUihnljT
ในฐานะ:Vygch1ipiAg9g6gkiUiQhgiRgT
ระบาย:VykijXilkWisjkjNkEikiykHj2
กทม:Vyf2hBgRgufMjWfmgMhxfbhlgE
มันจะ:VyhYjahLi0h6fyithsfehOgYhl
นพ:Vyhuggg8hthRjGe5hli9hYkqit
วก:VyjRnaoRk_iYkig-iVexeRd2dw
เเ:VyhTjijmhog_i3hphKfcecf7gR
ภาพถ่าย:VygqgqkOhdfrfeeZg2hVeoeleP
ภายนอก:VziMhShNiXhWgtfihhhag8fpgN
ความต้องการ:VzithKg2gnhUiAh1iphmhfkYjP
ในเกม:VziAkshdjni6gviIjwg6h3iDgc
ร่วมงาน:Vzhnf-ghh5h_gCe3gbftgQhLgz
บก:Vzg7lni0g-jJkEe2infqe-hYhe
ในระดับ:VzjzjslfhujTkTkpnBnBmip4ja
กันได้:Vzhqi3iHhuiGijiGlyjDkBjbh3
ซับ:Vzg8hRiHi0gKf3h2gyg2hegBg4
เทน:VzjmjtjfiNg2h7gRg_gZguimh8
มีอะไร:VzgQhUiDhpjTg8gAjNhQiJhnfx
สระ:VzgQfQgZgwhThHgbf4f3gOh9hu
ศิลปิน:Vzfufogyf9eTdBeNdag0dpfxdu
ความเป็นส่วนตัว:Vzfde6g7jQhCi5eXdjhijNhBnY
บ่อ:VzjFfKhQfZdngWgHfreugAfZhL
เดินทางไป:VzlmhffSj0hRgQgzhohziZidif
มวย:V0gQizf3hteBkAg7glhbjHg0hR
ที่เกิดขึ้น:V0gOg6fwhBkaiKhpkCgehDhKhK
ของโรคสะเก็ดเงิน:V0gWggixfRiTiSfqhKgef0jQiA
ๆๆๆ:V0hDhzhPhcgThVgxinhIgbhFfJ
ดีไซน์:V0hdevjRiCdmekdlfYhVi4ieiY
สัมภาษณ์:V0eegQfMhvggiahSjKhCgmfXg9
เงียบ:V0irirg-lWhjhNgwhti2h8hMhp
เคลื่อนไหว:V0rwmajVnanBiUidkUgUieitlz
เปิดเผย:V0hMjDjQkJfvk2iniqgohEhTjG
ธ์:V0iTibi8icidjEiRhmhdg7h0iU
แม้ว่า:V0hyiPiGhPhtiIhQjSiihug4gS
สาระ:V0hzjdjYg-ibjQh8jUgJhIhjh4
คอล:V0jijXlJkxhwibgQhwiliAgTfs
ไปได้:V0i4hbhjjiiBhagzh-hWiBhdiB
อินเดีย:V0ighAlJeyhxh9jWfiiohegEel
นิยาย:V0iBoJi1h0iGiAgClgiMjPjUer
แช:V0g1hohGj7ibhogriOhQhQiBiP
▁assessment:V0gwgLhFfliUkGn0ntj4mglwkx
ยนต์:V0l0knkTlQjOh0gGh9f6gsgHhQ
เมตร:V0j1kbk3jBg5iJjKhYhdglhGg5
ไปดู:V0eee_f8hAhrf9fnhqhRi2hagg
คืออะไร:V0gHhbi0ihiWhHjihjgchqjNhX
เป็นตัว:V0ngnGnzmriSjNhwlrini0l5hk
หรู:V0gWiFf5gAeHhfeifJiUhNiLeu
ในตัว:V0iLiUiHi4hegzhJhJgpgMhKhB
หัก:V0hPfYgEgdfkhJiigriejcffe9
บ้า:V0g-lifbidg6hQgSkNfjfseger
ลดน้ําหนัก:V0imjej0hOdJf1lFe6gxhhgCi0
การลงทุน:V0gdgRe1ezdwglhdgpiIl3iMjs
ทุกๆ:V0fxgYf9gegKgOgKf_g3gcfrgo
สิริ:V0hpkUiWiLhXgrfEfMhEgfiwgy
คุณแม่:V0ikehgieqhfiyfjhPePc5hOiT
ทําให้เกิด:V1kQlkmujvm-kqi1pVhSivjWgx
ผา:V1izgwgVhffBd6fdf4fKgifEhZ
กระตุ้น:V1nWn8jpmNiyiXh3lAiLg5iDix
วีดีโอ:V1fvfFfXhaichkfGe1d7dEcAfh
ในแต่ละ:V1flgmgfgXgdf-hKf-hdhChRhI
ตับ:V1lPkikokOgNlBiIgygnh_hNfa
เรื่องของ:V1gRhFh9hbjViwh1kkiSjSjnhr
สายตา:V1hFh1ffgLkchtgyhZhNiLhTie
เรียบร้อย:V1fTeufMfkfofbgCeyevePgSh1
มีเส้นเลือดขอด:V1kKfsepgRfZgEgOgFfSf9hafw
ตัวนี้:V1mtmSqxooghiYlHlRipmkl0ia
อวัยวะเพศชาย:V1kBkLh4hXgDf2gQiNeRh9hUgm
สุขุมวิท:V1g-fvixikfLfyeUgZg1iFgqgE
ขัน:V1gkhjgUgJhRhjiEiSgpgmgihN
เชื่อมต่อ:V1kRiQi1mwjximhtjHiPkThSi9
ป้า:V1gTc0eHfkejdwc3ebe3fYf1ec
ลาว:V1f-gJg2hugFeXgPf-hWhNf2hH
บัง:V1iEkOjfj6gpiNh2j3hyhZfig1
ิ้ง:V1iykCkfjLgkiHhShYg6hLhhfv
มอน:V1hohojAgrfkgVf5hMgpf6gUfp
ตําบล:V1ifeGhqhcixigingcgRgHhxlL
ในปัจจุบัน:V1h8jAhwiHjsiZibi5h_jnhyhc
ที่ว่า:V1gPhyiahGgFiWhDjJiaiFiIg0
เลอร์:V1hZi3hTixhFgkf6fqg2gjgOfx
แบน:V1g6gliQg3f4icfAhKkejjg3hz
▁transporter:V11ijtk3tjhydUhNe8cqfkfLdk
จะให้:V1fgiXgRiqg2hQh_iHjHjeikh4
ี่ยว:V1kgpnqamviwl5k2kPhZiEiEiM
องค์การ:V1kekMj1iajfiufKgdiFh6jOiZ
เลื่อน:V1jSh2f2i9iIf4jWfSg3g2hWjM
หมุน:V1jziTiMkEg2gjhOh1fjhWfjgm
สะดวกสบาย:V1iBgvimg3eqiugWjilqnTj2je
▁เด็กหญิง:V1hVhfhIhqgzf2gthTfYfWhFg5
หรอก:V1iVjXjChwh-hYgwkPiqgIijem
เรื่องการ:V2gAg2hJg5iciXjBjvhkhQiXiC
ดั:V2gzhAh-hdeIgzgIgwfzfwgEgj
ร่ม:V2hhhZhNg1fVgtfdgcgJhBgOfY
อ่าง:V2ikeggte3fXehhKfwhSiBiBgj
เคร:V2iGg3hahKf-jrgDfxhFfQhffy
คนหนึ่ง:V2hpiagJilkjhmhhmAg_hSggfw
วะ:V2iUjulSh_f4ikg0iFgqerf7ef
เป็นสมาชิก:V2e8iuh7iedhfNdoh-k8mRing4
▁กิโลเมตร:V2j-f-g0i-hDglhnftgfhag7hI
คลับ:V2fTe_eaf2fxf6fWfNfXfWgHgN
ในโรคสะเก็ดเงิน:V2hThUjYhDihh-ggh_hKgai3hU
พ้น:V2h6hBgvhXhcgfhdfIiUhHg2hS
ผู้จัดการ:V2hGkDi8idiCiOgwhAfxgHifiu
กําลังใจ:V2izjSgHhThrkPgfnohIjUhLho
สูบ:V2lSkeiej_iPifgaivhUhKiWh1
ได้ที่นี่:V2gdgpf_hZgEgSgOfrfEfBenfQ
ตาก:V2iUibhZjViChXgOfrgyf-ecgP
ของแท้:V2fbgTh8gFg5hWglfvfTfRfhgI
ได้ใน:V3hGh-hgiAhihwglhaiJhLhdg_
สระว่ายน้ํา:V3hAfIgXd7e4hPeNhGgLiCh7h-
พาณิชย์:V3i9gIishCfQhPf8fqgyiTf-gO
ประจําวัน:V3jGhfgegVkwh-hTgdfzgUhKiz
และไม่:V3igiamvirgbjri9kflsiti0fZ
ดีที่สุด:V3fxf4fAgFf5gxgGfzhDhUgef5
กระชับ:V3lYmVlghvhSkTj8jojBlNmzml
สิ่งแวดล้อม:V3sPhvpnjslWfmgGkEjljeglip
ครั้งที่:V3gHgLf1gmiigMgEg1gYf-gVgJ
ฉลอง:V3htfThDhqhlgBhRfEePcfgzhu
แม้:V3h3iEh4hOhThvhpi_kRi1iNhe
ถอด:V3gvhWhjhAgRjAhbgQhRgygihU
อักเสบ:V3iZiehih6kDiUg-itfYggfOfo
▁อย่างไรก็ตาม:V3hri8ljhlhDjIiclgkKlGhPe0
อิสระ:V3huhnhPfsgDhDg6fUjFi2fUhg
ที่เขา:V3h7hhivhYgliwgPithzhpi5f5
โดยไม่ต้อง:V3iEgciGhOgLhNgEgck-iBhKgL
ไม่ดี:V3gxf1f6hHhYiAi3jXhXkpgxgB
ริน:V3gllIg2hhhHjdgvgXfxhJgcff
มาก่อน:V3gqg0h3hXiXgHgWgHg7fQhwgu
กําแพง:V4fwfqfmhFe4e7ftgqhFiVgHey
ยาเสพติด:V4kougluiikMmae5kdjsoKnTls
ห้า:V4jRiBjtj1gIkLkVlIi9iqhXg8
▁competitive:V4iZhfgkhLffhEgvh8hylBiMhl
บางส่วน:V4hDgni2hRjWiij3j5jVjCh4hS
งง:V4hwh7hsiNiChJkbjNgNhKhwic
ผง:V4ivhfh6fZgjiPh4hCf_gihghM
ที่นั่ง:V4nUjEkAh8ipiadIjIl5jWopi4
ความอ่อนแอ:V4lxl6khiwhjl5jXlmkflXh2ft
ิ้ล:V4jYkNlrkmiWivjAf1gUfae8gL
เดรส:V4hPfacxfke3eNfzcydnelenfB
รถไฟฟ้า:V4kNk6g4j5h7gyf2ezjfjakDiN
อุ่น:V4kghih6jOjyj9jCj3fOhMg4go
อาหารเสริม:V4kzoLkof1eQjShDipjknpiTjJ
ได้ทุก:V4hUgxh0i0fdhAe9g7jaiAhBgc
ใช้ได้:V4jAh0hlkhj-iaiPhnhdjQfni0
ศิ:V4hkl4lnjthtjwgShgfsfzg1gT
นําเข้า:V4jhgyjgjVgqgEh_fOgugThehN
ณี:V4jYlkmvh7hojzh3jrjAgzkcgZ
ตกลง:V4ejiVhlgdgljDiMkrjwkYlNil
เล็บ:V4emhjgziSjbhag6gDeve7gXjn
บะ:V4jQi1h3gre_g2fZfxfDfkdSdz
ประสบ:V4iLhVgNhSk6h2i1kQhHi4hchp
ๆๆ:V4iskLkjjGgWgogyjJh_hqiPe4
สตรี:V5ibfyhMh3gfgGf7edgPgzhThi
โดดเด่น:V5kJjVjDhHf-jGfMjJkakJkefu
ทาวน์:V5iXgKhQhof_gRgif3fSfng9iW
รสชาติ:V5jNiEkmfujAhpjzk5f4j6hxgV
นักแสดง:V5hinFkjiugUf6dxh6johYiwdr
ซื้อขาย:V5hUhkhAjAhTh0ithjhaiGh_iI
โซน:V5iHhDhUgfhegWd3fEiHhChWgn
การทดสอบ:V5lki4kDjzlZmXotnXkGlSjDkn
ต่อเนื่อง:V5jzjyjOjKkQi1iSjzizi_j7jr
ก้อน:V5jAiDiog3gPgoh5hpf6gHg8fJ
ลาม:V5jGjnmNk2jNhqhijaiMidh_ix
ทราบว่า:V5hLh3iriVjekBjyjdg8hpiPir
กระเจี๊ยว:V5hdibgogFe_hhgAgVdNexgJfV
็อต:V5hMjMiThTg-hFhpgEfYfVfcf1
ณฑ:V5hyiKhhhphMhYjLiGhlhmighr
น้า:V5h5hijahYgHgxifhPduclfGeg
เซน:V5hliSiZjxgZhGg8ecfoe9hOgE
ฒ:V5iYkYjmjXici0ibihhhg7jgij
มาตรา:V5flhxhThBmAl7kWl1iqgNkElW
ย่า:V5i-pAm6l3klk5irj8hshhhmgY
ผมก็:V5gaiFjekQh5g6hHi5iOishWgt
อยากได้:V5gHhlfhiSeLgHhIhyinijmBjI
บัณฑิต:V5fcgOfPfnfYgCf-ggf5gMf9gW
ฤกษ์:V5g7iRe4glkjhZghiLiqi0ifiG
ลําดับ:V5hVhqhJfemVjOiviijXjImylY
อีเมล์:V5hRhUg0k2hShCgzhzgBhSfdii
จิตใจ:V5jYg0e9gPhCiHfnjmfqhLjCgZ
รับจ้าง:V5iogTesh3ezfzgwfWfpgzfEgE
หนี้:V6gdgIfYgrg-iOiUhqg3iQiQhp
อยู่กับ:V6hAhof2hViwiLgUiehmh_h1iT
วิช:V6gGg0hShMgNiNgZgif9g3hDf_
ทุ่ง:V6ksdGhXhqhCdmgyggiagOjbkB
ข้อสอบ:V6kMkgk_jQivknnRmtiBiWhhik
ลัง:V6htjMhqhlfigLhFgMhDgqgPgT
ล็อก:V6gjh5gxjHhViKgTf6gSgGfliP
ตระ:V6i4jGieichAiGiahMgyg5iOhN
ทุกข์:V6g9hjhNfwlAi-kYjbh9kglcjN
พระบาทสมเด็จพระ:V6jJhomdgcgqescig2iBgBlqfa
ตึก:V6f9gmfzg0fTjYfohPiBhNixiB
เนี่ย:V6fLjYjhhwiBiphYiHgFfeg1fv
ข้า:V6iKkIksiqi9gxiTiXgbe5h8gh
ผ่อน:V6ifjThylJgiihjai8knl2irjE
ช้อปปิ้ง:V6g3eNfefqe4gQfJfaiHiRhmhf
ศิลป์:V6hKhcjIgjfOf-f2fmiWfohjf6
มป์:V6jcg1iOhLhChYj5f2d_cme6gd
แพร่:V6l3fOgHhwd0eZd6gIiVivhMgP
เวล:V7iqhTg5iwgtgagVe1g6gWgWf7
ทําเล:V7hIf7fqgJihjaf5i3jsjzk1jw
ผิวขาว:V7f6hbgxe6dWg3f6ebfmglf9el
กังวล:V7h1hzg3gfjDilj9iofNi-iWlL
บาดเจ็บ:V7iwfVeBgcorkSiwjngmjXh_ja
บวม:V7jhjzjwhwhtjriyjNgJg3fGgL
บทบาท:V7jrl4kAjMiigThujehpjIkOhM
ไม่กี่:V7f7gagug0hshGiWiHixiNhLg2
ในโลก:V7d1g2eOgnisiEhBhRfgfcfbfV
สําหรับเด็ก:V7gVgMicfJhHiqh1hRhwhWhShx
คี:V7gWhWhjg1gYgGfUf_hSgAg0gS
มุมมอง:V7f2fjc5fGiAgegvinhHjqhniY
แก้ปัญหา:V7hjg8jbjejCjNkmmSjOmKm5mP
ทั่วไทย:V7hegkf0f5ivhre7gjhZgRhOg-
การรับ:V7h3jqhAkVhohajHiehphbhnhv
▁าง:V7hyl3mYkLghjYjCk1lgnAh5eL
ในบ้าน:V7fYd5fShDiqf1gAhagefWgrhU
บูชา:V7fPfyghf5eVf_h6fHgZflf7gb
ที่ขา:V7gngmfEfijNhPg_f3dgfBhKg9
๊บ:V7fAhqfzfegFhIgXgdfphDeRgG
็ป:V7hViShnhag7hYhxgxf4f9gghc
ปทุมธานี:V7gYd1gGgScIhHhhgQfwgSjOjU
บิ๊ก:V7dQg1exfFdsf8dRdnfVgqdza3
ต้ม:V7gohahbgZfmhmhmhdffgPhWg4
ประการ:V7jnm4p0iFmYo4mhr9nVmTnAjy
โทน:V8h8hLguhWjPhjjNhsguhjiKjU
นี่คือ:V8e8f5h5hQfWgqgjggfMf7f7eO
คัพ:V8f-dld-dmfnf5gigTfigQgOfw
อาบน้ํา:V8fPepe-d5h_foggeddnfQgYgX
อยู่บน:V8jNgChNgbfygfgxhXiFhOi_hY
ค้าง:V8knmflokflEh-jqkykXiXjgh-
กันว่า:V8h0k2m0iMi_jQizjdihikj-gr
เงี่ยน:V8ijivfbgkipgwgbhlfYfkiNho
ทรัพยากร:V8lsiziCgCjxishCiOjolFjqkM
ประสงค์:V8i1hTh2gBhNjJgEkUiEiHlqjO
ผู้อํานวยการ:V8mBiTl5maeZg4fyipjHgzl8jA
ข้อมูลเพิ่มเติม:V8igiunhjFjWpVmhpUp-oVm3kp
ทําอย่างไร:V8fYhRf9hhi9hTh6hfikkXjpkw
อนาคต:V8iAhQgJhLhigRfYfdgih8g9hj
▁inhibi:V8j2odmtkPh6h0gnigjNjwjwkt
ไทยแลนด์:V8hzihiDiof9g4g6fzjbf2kPlJ
แน่ใจ:V8kzjRlqlAf4mfl3oalvnCmmlD
ล่วงหน้า:V8hmgEgPidh9gFiHfbkmkMlTlM
อาจมี:V8j4jfi-jZkRjYiSpIlalli6iQ
ประดับ:V8gcfbfEfDgzfbf6f0gBgYf7gt
เพิ่มความ:V8iKhUh3gogEhDkEhbiRjRh2jB
รับประทาน:V9jgninBhAjHjkhQiiiCj_joit
หลอดเลือด:V9lUjah7jRikiPf7hIgkh5jCiA
ตํานาน:V9eYgMe-hKjQjBgZhlfVgVeYcT
พระบรม:V9fLgfhneZfIehd5fJfecchFfG
ลุย:V9h_hdgRiqgif-g3gWhwhmg-hk
ศีรษะ:V9jCj2k7kFlih1ghlqhVimmnmL
บรรดา:V9gxipg8gXhYg4fgilgOghhffT
ซ่อน:V9hbkQisk0e4gvh0gFgLgBgdh9
การตรวจ:V9hJhSfWhul4nVoGlainjqijlA
ในเวลา:V9hKg1gTg3kPgUf9gvg9fnhQha
ที่สุดใน:V9gwhshLf_fPhBgtgXhhgxjVfW
จังหวะ:V9j9jAfkiQkrhWiwieg_hfiPkK
เพลิง:V9jRhgffgZjbe-fWhrdeeCdTfz
อย่างนี้:V9eTgdf6f3g3g6hjiNgWg-fde4
ราคาพิเศษ:V9guf_gJgwfogYhBgekWkgiKhu
เวน:V9gce7evfqf8fvfNetf0e1fJfK
ไม่อยาก:V9hvgbgegRhPgfgGh5jQiui_hd
มื้อ:V9iRiYikg_jYgxhmfmhAfZiGhZ
พริก:V-hckFlShsgqjEikhahVhbjVgl
พูดคุย:V-iWfoihlAhZiWhgnvjqkXl2jh
ระยอง:V-i_i8glgqgMimeRiMf2gOfwe1
พฤติกรรม:V-kwnhi8kCl6kGi2oQhoi7kgnc
เส้นเลือด:V-j2iTg-iLi0iUhWhwf1hzjXh9
ยิ่งใหญ่:V-hbiXhGgHeIdofCeCeUdQfQZH
สามี:V-fUewgKhLkYhskWjFdGdjcpfj
มีอาการ:V-nOnxlMlfr0ljk5oseDgMgkhb
กี่:V-gHhwhAiChvhEkxgXhRicirij
ั้ง:V-ixnknVjViBj-iOjshogjhTgI
ุ้ง:V-gjh8hlhMfrgwgogWereveYe1
ิ่น:V-gakAjjh_hVjog2i4hYgsgWfM
สเปน:V-dTd6fPexbJeHfPcEcub2aQaq
เปรียบ:V-hrkjmejJjglWlVo7nkpbkagW
ความร่วมมือ:V-h7hZhPh3iojEhbiietiYhSjr
คลอด:V-iag0hOhbilklijfWdbdafUfx
สาธารณะ:V-lTgEjIh4iKiAgHkmkIkMlzik
ภาษาไทย:V-ezjCj6gPgvg9lFkGjThnjxk0
พี่น้อง:V-gMgNe_iQhSezfVg8hKivhRe5
ผ่านทาง:V-jrhYiZkehvhNh-ijjziuhrhh
เล็กน้อย:V-h2hYjviEkdiqlJl7ljkUhHhk
รึ:V-fKizh5iDi9hdhrh1f-gDf2gh
ดี้:V-gyiRgihegAfld9fPeXe4eTey
คือการ:V-j2knngkTiJjol1mQkGkpnTja
แถลง:V-echdiRhUgLn9i9lFhXf7ihjb
รัสเซีย:V-hDjHjEefetgueRe6ePcAamek
ฝีมือ:V-fSf_f_gihJfMe2gCfYfGgfhX
อินเทอร์เน็ต:V-eihteOjcdgdxfjgAjGmbfWiM
ภูเขา:V-hjeRgxeyfSf6iGhGhdhVhKfS
แรงงาน:V-j6hzi6iohdjzhmgWfIh4gSgo
ความร้อน:V-nHjGh_h8jTh4hUiTfIgTf2gF
คนนี้:V-ezingyhDhAfxgchlfsfMfoec
แนะ:V-fhhDglgshpi_h3jdjuk2jYjv
▁อยู่ห่าง:V-iShXgZiOhGg9icfsgUgfgMhA
แย่:V-fkgpgYgKhniRh8jYgLijgeeH
ล่อง:V-nCiwg6j2gJgajKgLfYhBfigl
้ด:V-hVj9kYh8fahlfAftf_fRhDfp
้ํา:V_iOkBj9iQiejCiHhjgDgHgAga
ชื่อว่า:V_eYgjhyhAjQfDhPejfcg8i8hU
ก็เลย:V_hPjHkPiMhggQhFkLiUh7iUfV
อเมริกา:V_hIjViPe7eoewdvb6eceMf5dC
เต้านม:V_hIfTfdhCfJgOgyfkhQhdfbhs
นิ่ง:V_jai0h5jvi2iDhthjhMgthIhe
มีผล:V_jolYjkjClYkXmzmxgvjtiVjD
อีกหนึ่ง:V_gCgxhRgogRfUg9fygGh2gvgw
กับเรา:V_iFioiLi8gKh8fLh4kaktihhR
ความสัมพันธ์:V_k_kvjQkbp1lVlXrKgakEi6jv
ดิจิทัล:V_d9fLfGh_dbfUfBcpgbjQe5gs
หัวนม:V_eWiOfEf1kBjghDg2eqeae0gl
ในรูปแบบ:V_iSi-i4i9iHhbiIkRkrksjWiQ
เบร:V_jlhcjnh1fohkgffQhdhXgdea
ิ้น:V_gMi8h6ghgIjNgphFfafSgUfF
ไปถึง:V_h8gcflhRg1fTg3g8gzgfhsgx
ทารก:V_iRh3iogciVj9ixhMeveefufh
ลิงค์:V_gfh7gkj5j5jDhDinhai3ephV
สีเขียว:V_owkLokkqh8jsgnjigDjDhzeE
กันเลย:V_gXgphAfhhZgGfxg0hKhGiXhu
ในห้อง:V_gPgRf2hzjkhXgugGhIfDiOgl
เต้น:WAjqftgMjhgdg-jbf5gEfsgQhx
เก็ต:WAg6iIgvgbg4haf4gkf6f4gxf9
ช้อป:WAiAf-iQg-ejfygpfMhXhfiVhc
บุคลากร:WAiVgdhwgbifjUfwj1hFgsjdhM
บล็อก:WAhdhAg2hKiCimgXfHgYgYf-hy
เพิ่มสมาชิก:WAjokwh4iJeDhciphthgishPiy
กลางวัน:WAlefmiDjoiefNgMf9jYiKiWiJ
มองเห็น:WAfzgefRhXiaiVibjKhYizjfjR
ุย:WAi3lIlckyfHkphQjNhAiihef0
ลั:WAhsiNkCi5iOjAiwizhKhKf9hK
ข้าราชการ:WAhFkOhyhSjslWjnkRezg4ilhw
ดูเหมือน:WAjIiHkqiRi1iUjUnXi6kEiJhy
รุ่นใหม่:WBkChdiVifgjexgffKg5h1hEfz
วิทยุ:WBhZh-fgk1gHgTgDe8f4gBelhN
สํารอง:WBixe0gGgnivhhjDgbkIlxkFl1
แท็ก:WBhCgcfdiKhthBgKgmgnfKgThR
ของโลก:WBi-iTjhimheicgPhvf7f0gFe4
สป:WBhhghjTjKfGf6fmfZhjg9iAhR
เศษ:WBhOgKhKgahZhhkYhLhQhbfagJ
มัธยม:WBkljAkqicfueqfCigkKgrj9f5
เกลือ:WBhYgZhQeigfgwgRf4dIfffmh4
นานาชาติ:WBhbiWhhhwgpiDhUguh7hWhxfn
หลอก:WBebiVfAiveViZjJigicjQgmi1
อ่านรีวิว:WBiQihpKi-klosmEsKpaplnUjX
อ้าง:WBfRjwhWhXhTo7k3opi9i3i_hu
สมัครเล่น:WBf2iqhhhwf1f0gVhTgeiQhwhm
ละเอียด:WBiShkkiiLh8jLjPjKiihwjJit
อย่างต่อเนื่อง:WBiZh0hbhCh8hqg8hmhJhhiUi0
ได้มีการ:WBiriojuh2jNjNjLmBi6jnjlhl
ไอ้:WBgpl0mXkFg8hihwkygxe5hPe7
มีผู้:WBf0gbfyg5iVhQgui_grgwiHhi
ถ่ายรูป:WBg_feh9jXglfIg5jTj1hQijhf
กุ้ง:WBfqfrf9gvcdfzepdQgmecgmfn
และบริการ:WBikhDjLi8gPiNfNiDiuj1iQhO
เซนต์:WBiTfEhFjjfHgUhVfCg2gHhUgV
สีน้ําตาล:WBiKhzmmhafoiJhfjyiMiuhWf0
จําเป็นต้อง:WBhPgPgOgrhsh7hDiui0jQithg
แล้วครับ:WBfShljdkfioiPj8iPhWg_iejD
ไข้:WBknkMeYgUpjmyk3incweYjrjV
ย่าง:WBjAgdhvhcflf-g_hSf9grgqfK
ยักษ์:WCiRhqfshOdodTh9dddAcoe8dr
สงกรานต์:WCg8Z4dbepfkb2fNfIcad5fbeu
หมื่น:WCh2jLgHhrfNhojTf0d-fofxgt
แวะ:WChHcJeTfuhqePeNfuichVg8it
บวก:WCibi2fpjGgZkOnyjkhwlqhBif
พับ:WCjggPgjiwdsfzf7fghyhkgJf0
ด้านการ:WCjLi3keh2iLj1hEk7iOiNjZhN
เกีย:WCiwlgl1iwhtiegth1gygZgGeb
ต้องทํา:WCiIgxhgighwgkg7jJksjzkVjt
กันไป:WChqhmgehHjsgPgcikg0isj9iY
ต้นไม้:WCjOgLitgsiMgCfqjte4f3fmf0
ไปอีก:WChEgwhPhxgPfkgQgch5ini2gi
การฝึก:WCjTibhWhmiCi0i1iehDhxjklK
ลุง:WCdMejeohliCghffiLg4fYeUdY
ยอดเยี่ยม:WCfIgLemetfqhlg7hKhEiAf7fC
สูญเสีย:WCg1hhfIiqhUhKkZf8dKgdeUfE
เลน:WCjQhsikjxiEgyfUguhHg3gigS
บาย:WCfOhqh4jUfhgjgvgthLhlgMgO
ผลลัพธ์:WCgNkzirhgltmVpJmxeQg1guki
ริ้วรอย:WCiyilkJfNj-hFi3hBiMksjJh_
โดยตรง:WCiciQiSi7hOhsgCjDkEi-iRgh
ณิ:WCgujNjlhihajjiJicgWfxithJ
แอล:WCg_jskgjFiyiGiKh0hZg6flg8
บี้:WCiLkijVhliEjsfNh2ePfge4d4
แช่:WCjXhCjFhvithTg2f5eNefeogk
ความสนใจ:WDjWjZgZguilivhvkgiAj1kqk5
ทําหน้าที่:WDkYjckzl0iOh1g7iriJiVlpjX
พึ่ง:WDe4geelfsgiiJgWh4gCgtgsiT
คุ้มครอง:WDiAj-jejBg5kgg7jIlwnLhzpX
เปลือก:WDlXl0nKlVi5jghCkPjBkCgifd
เบีย:WDfYixhNf3fNhPf5fFgtgyeyd8
ความสําเร็จ:WDgjj_gWg-fflwiZkGgsi7oznY
ทันสมัย:WDkVh0hpgkhPgdgLgCfZiVf1gl
รักษ์:WDj8lOiui7grkVf7jFiUg2kRia
มี่:WDgSisjDg4fKiGgHhBf9fugmfl
▁เอฟซี:WDixiQhqh7gZgafUhGf0gwhvg4
ถ่ายทอด:WDkikHkRp-iQhukih4gRhCg_iR
เหล่านั้น:WDgzfXjUfpeufefQjph_hRi9cG
เพื่อการ:WDhqhdhzhpgmh0g2h7h0heiohf
สวยๆ:WDenfCfNezfPe1fHfwfIgQf_gW
ลิป:WDfKhVhbgmgJhEe7f4g-gvf_gC
มาใช้:WEjdhwiEjNjMh9h0hnhNkOjFjp
สรรพ:WEgrh_jkgugcjghRiLgzhthDgG
วู:WEgGh9hQhQfVgtgvgFf8gUfQf6
นครราชสีมา:WEd9edc4b_chheclgchgdrjbeo
ภรรยา:WEfBeNfohGiuhoiRiacNccczeX
ถ้ํา:WEgIgCfKhmgGfbhtgjerfGerf3
หลาน:WEeYhViciHhwjQfhi_dyc1fdeO
อย่างน้อย:WEiQhDjZhdh8iSjGmjoymKmch1
จิน:WEicm9kpi9hmhWe2fReIfKfWeQ
คลื่น:WEpskFkUsRlgfjiihYjqi9iclp
สามารถใช้:WEkgimi0kdjXiQh2i6jIj8iHiq
▁interaction:WEkIkSh6jwlTg5gjlrgtjbhTh4
อนุญาตให้:WEgZhHh4iOhaiAhPjSlDiXg5ii
สังกัด:WEhOkShyh3iQhbhQhMhBfdh3h4
แว่น:WEd2fLdkdegCfLeOeghliSewgO
มืออาชีพ:WEd4eeeYffeZgDfAgjfPgWgigE
ชีพ:WEiIgOffh1fwewe_dUc5d7dxgF
ตัก:WEgUfShkfdfjhghCewh1gijciB
ถ่ายภาพ:WEhPgFhDkch_f2hchjivfqhjh2
ษา:WEgpiHg9gUhig8ghg8gRgNgqgL
ปีใหม่:WEe6c-g2hNemhAhfengldiimij
คนเดียว:WEgwgQe_gIi-fVhZi4lOjJhVgK
สดใส:WEiAgShBfcfKfve3hAgJioh5ha
เอามา:WEhGhbhxiWgJgaghhahUiQh8gN
ก็ดี:WEfigdgdgRf6g4gyg2fihGfzfl
ถิ่น:WEg9gjhnhJg3gufwhZhoiDiSgP
จันท:WEh_iPhnhzkWe_h_iihbgahhh9
แกะ:WEiDgQgphBeRhQhgeaeYdGeMfR
ไอเดีย:WEebgfebgThxgOfthIfYh3iPjo
การดําเนินงาน:WElxjQjWkojCjWitkTiKjwnRn-
จึงได้:WEkgkCmRjofRh4gXiOhngEheej
มิล:WFhli2iCifgrhOiKfihhiChNgV
ลิง:WFhFgmhuhmgjiPhNhSfHd-dyd1
เหมาะ:WFhli6iAiXhxi8h-lSnTnVlxji
ล้วน:WFhsgQkNhJeKilgwhikMhGitgn
พิพิธภัณฑ์:WFhNbyhChKeOgEhafNgndXd_c0
เบื้องต้น:WFhNhHhnh1jHhri0j0iuimiKiA
▁properties:WFh8htg1hZiThLhbjlhYiAgWiS
คราว:WFjUiljehqhsjHg5kBjRh3j4f2
โชคดี:WFhLhQekhMhCghg8i4jhkdi6h8
ส่อง:WFgihkgOibichhjRh-iwivhrik
ของผม:WFiFhkhojHhkg_f4ijjUivjNg4
โข:WFh0ixioiTfsfbhrgyfWfLhafS
ชั่วโมง:WFhhfzf9iOmKgUh5f3gmf4hVjE
ได้จาก:WFgXhVhIhWhSiGhihdgXglgkgR
การผ่าตัด:WFixgYhSjVhfhohyfijljgl-lH
พระราม:WFhJg_fkhDhyh_fPgdgAgVgcgy
▁อาทิ:WFiNkioPh9h7kihfm5n7kAoCg5
การให้:WFhphohIi5gGibiOi_iaiFiegv
แต้ม:WFhKiPfQhViiiHkAiCiAigkpjy
อิ่ม:WFhii1jAflfxidhshVhBg5jwjC
รู้สึกว่า:WFjRidibijkah-kilogaiWihiW
สายการบิน:WFiFhGgigjfQiJgyhJiiiPhkhV
สวม:WFj0igiKi7iaf9gRgxg7hphAid
อาย:WFhGmjnGh4hjkShyiWgKeugugF
กซ์:WFhhkkh6jFiEhBgzgqfzgAcVfU
ที่ท่าน:WFf_gLg1fefjg_f3hBgygnh6g1
ไปเที่ยว:WFh6dUeLe6ewfVflhQhLiLhygs
ผู้บริโภค:WFjPg-mhfjenhVhihnhxk7jnjR
ออน:WGiwi4jJjxhpgyhBgshchlfYhe
เหมา:WGg1hBgzhRhSg9hciThviciQhj
เคราะห์:WGjthXixhphvgGgihkgjgNfNf7
ติ้ง:WGhviFhBhqgbhQhGgnfygFhdge
เลิศ:WGjzloj5gjfbklj7kCjlkFlQhX
ห้วย:WGi7hOh9kDh_hehwhJdYeie9hh
เหม:WGjNjmjnhogwgSg5hQeFfGfHfA
เงา:WGiChYhZhcgagSg4hNfuf3eaey
สาธารณ:WGhYgygvgThEgwgcf4flfUgTfz
ยังไม่ได้:WGf8gNg9iagWgOi2gdiGgGfrfk
สนิท:WGhEiOejg4jXiSf_iTgYgVilin
อิตาลี:WGePffgjeJe6hZg_cJgcdpc7aI
แลกเปลี่ยน:WGjnhVgikThggroUhYhgl-gYgY
สัตว์เลี้ยง:WGf7gCgZfmgXfUegeXeVdRdUef
เป็นเวลา:WGmJiLlKj4qIikhukylDi9nOj7
อเร:WGh_hWhlgQgMgkfrfdfef3gPfc
ในอนาคต:WGjuiaieiLjwh7hJi4iTjmkMj1
คิดถึง:WGh_epfAhsjne2fchUhwhyiuhY
อุบลราชธานี:WGf1eOcKckeSaxdiZNeTgof-hR
เลือกตั้ง:WGgzfdfjgoiIi1jdgIkMkijLjH
ิ่ม:WGkYlEkujLhbh2hik6f5hSilg_
แกน:WHjLjRjCh8iEiQfYhdf8f9fHfw
ความช่วยเหลือ:WHg2gEhxiSgWm0hNoRn3nllmkh
หน้าตา:WHePhrgjfai3gTfnj7gth_hmg_
ไส้:WHlEjRjrjGhQg9g_fpfshQh0gv
เครียด:WHkug9g_fZkIjkinjbfbhXj9jb
สปอร์ต:WHj-gjiDidcOgneKfwhui0hAgF
ฌ:WHkpj_mljph-juiLi-hxfyitiR
อุณหภูมิ:WHpShplLjtoOkJoslFieiQh4jI
▁สพป:WHgXdRdufzgae3edezgvgrhjh-
ไม่มีใคร:WHgSgPf6hlghf4fefdhwfdf4e7
คลินิก:WHgcihf7jLjOsqhSibhnitl3ks
บริจาค:WHhfcserjVehlWhyjJgzibg9fZ
ราศี:WHhXk5grgajofug5hsgag_g3gh
ภูมิภาค:WHkehwi-hEjwiTiCjFibiCiui5
ต่ํากว่า:WHjKhwjOilgWhiksiVkUimg_gV
สถานะ:WHlPkClMlymekljTmak4jzk5i0
ห้าง:WHfngKiKg4fljJeBhCi3iljSfW
ลั่น:WHjIlQlDi5hxjKixhKgxgJguhL
เฝ้า:WHh0hKeVi0kogujGiTiVhCjXmo
อาหารเช้า:WHizgFk3hlepenelffmomQiUe6
ทั้งสิ้น:WHgThLhRfugjiEh4hAhKgmg7fv
ณัฐ:WHgDici8g-fXhdiBitffdKe0fh
▁explanation:WHhjkblvjqkJoIpXsZicjbhYiM
ทางเลือก:WIjMh1hajSgxiyhRjFqSuKkykT
ประเมิน:WIfphCf-fwh3jGnClginkcjmj4
เง:WIh8k8k2g_fiiWjOjSjdjQkqiC
ทรี:WIhagsgKhSg4gihCfCfEfJf0g7
ของมนุษย์:WIiXh3i7gpi4jKgYlYe9eBiXg0
ถ้วย:WIf-eWf2dqgIf1gdgAfTfvgfff
วิถี:WImYiMisj3gzgkfQfFg_hXf-gz
ซึม:WInPjll3kTjOhHhmiQfLg3h2hd
เครื่องสําอาง:WIhRihjgeJhShLfJf7fegeiMg1
หลักฐาน:WIi2kekgjblAqwlipIiniDh0iy
ทุ่ม:WIhdg5e3hwf1gTgcf7gPhZiciU
ผ่าตัด:WIixhGhJkDiYkFhLfljmjhnTl_
การ์:WIhJk4iTi2hFhchQg2e4gefWfS
ให้ดู:WIhShFg5hOh-g4hVgefdfhfzg-
นิติ:WIjvmtk1hnkZmYholAirijj4jn
มิติ:WIlCifkuicgviLibi6iri5kVhs
ุ้ม:WIigiEjHh3iIidiaiOebdwgtfm
เครดิต:WIfZh6fKgOhPk6i5jHhwhJgEgS
บรรยาย:WIj1jdjhmvjjjhkzmChAgViOil
แค่ไหน:WIf2gzfogTgqgEi2gkf4g3gShB
สีฟ้า:WIiMhKhUiwhuhthGh-iVhyfpfe
คุณค่า:WIlqjHkTiDgNkBlRlolFnqlSgE
พลา:WIjrigieiCgNglgFhThOhhhshP
ไชย:WJfti4iEjDg6hahshcfmgifYel
เอกชน:WJkHhvheiRgBjhhbiRkLkdlakx
พื้นบ้าน:WJh4eLiehNdcdbkNe4gUiZhgig
หวังว่า:WJj0g7jvjKhcjwkEnQoMmromnS
ผิวหน้า:WJfYg9hcdVhggLdjgNgZhbimgs
จะเห็น:WJgvhcgihWiUhZiPhug3h_hAiC
ได้เห็น:WJiMhXi8jgh9hqhTi_hVgxkShI
ลาส:WJhJhZhXhQh6hlgQfvgDgQfbej
จ่ายเงิน:WJeqhDfSiufjjsk6jBhukHiljD
หอย:WJhQfRh_hfexfhfteOf5fBh1gJ
เทรด:WJlVkai8p6iLjkobgckKm3jIn4
เฟอร์นิเจอร์:WJjQgamEgld6e1c1f9iliqkoet
เช็คราคา:WJggirn5h0ftnak0m9nAq4oFiE
เหมือนกับ:WJgRgshTgmh6gzhQh_hShwhCgn
ผู้ช่วย:WJf9evgMgsfliKhZhhjBj4jYkV
ของเด็ก:WJgvinj7gih9lPhmkYfhehjMf8
การชําระเงิน:WJfKgwgrile9i3leijjHk9iJjT
กล้วย:WJirj9lGjvkWi1gGjUiLi-gYiG
ประสบความสําเร็จ:WJfahneRgBfgi9geiQguiKljlH
ตะวันตก:WJjFjslNi1gWiHg_gCgohCeLfY
ได้ตาม:WJhgiSiRi2iZjQhOkalckWkcjH
ค่อย:WJiwihiSi2jMhNiVjAiZijkYkm
ฟิน:WJhWiqiphwgTfXfzg_gWhhhsgq
สหรัฐอเมริกา:WKisjdknfqfAgkesdOgSe9fedO
ซ้อม:WKkElfj8lSl8kikshpeud2j6nF
ฝุ่น:WKlxfFjlg_hTfydmimf_fneveF
ยาวนาน:WKjegliDhKiHh9gMiRhNiGjQgg
เทล:WKg_hmfph5hCg_gEdYe7fMgnhC
แรกของ:WKg4kil4k8khg9g6iXjfhUl0iZ
ไปเลย:WKiKijh_jGglfkhKhBj1jAkziM
อย่างมาก:WKixhzhrf1gXhaiFjehgidiUf2
เล่นเกม:WKgEjNfXiohpfdg8hOgohgh7gz
คลุม:WKgHgcgWhWgYhKfqgugvgefGgi
วันเสาร์:WKiFeVfchShgfdgOfBgVgdfxgu
ความแข็งแรง:WKnskakChEgzjphGjmgyjJf5gH
ณ์:WKh4l3kni_i0j3iNkMfnfVgofj
ที่เหมาะสม:WKjhi-jLgmhyjsj7oNpGrJpElm
ไม่ถึง:WKhlgLgShAgtgchngqhtgGhEgw
เสด็จ:WKl_jfihlclRg0iYiRf7dVikhb
เชีย:WKhCjij7hyg5hkfbhFf-fggWei
เลนส์:WKgigChKg9h4gjfsgChnhcgFgy
▁ดูดวง:WKhXf9guhqgGhGjNhtg1iYiShz
ส่วนผสม:WKiqkbk1f2kxifh3jhiFjtiijM
สําหรับคน:WKfjf-fygPiQgbfrgYghfTg6gh
สัมพันธ์:WKl1m-lUkzqGmokNq3h1likakX
พันธ:WKkOnSkUkRmnk-k2mDjQjijDih
มณฑล:WLiZgkiihafwg0grhHjphzjwgq
ยังไม่มี:WLg7hAh7iWgdg8hIf6ilgYf1fr
เซ็นทรัล:WLe5dDd2fTftgsdYesgyfhhbgy
วอล:WLghgQgXiFhsfYfwfDgcgMfbgZ
ให:WLhakXjWjZhEhqhlhohRihhzgb
หน้าต่าง:WLjGe8hYk_gVeqhqiIksjggzge
บางอย่าง:WLiWibj0iSlVjDi1oJkhk3jwh3
แถม:WLgyhziaiCgdf5i5hSiajhfogy
การเลือก:WLgqgcgVgVhQhUhZhOminuj8i7
กําเนิด:WLjjkgk-jTjFiwiUhif3fte2fH
ดํารง:WLjYjuk5iGgAjMgLi1iHiZjrhT
อุบัติเหตุ:WLjmeHc6g4naiigSkJf7jNehh9
เสน่ห์:WLkJmFgvjOgIePgRjWkUkhiWg6
พ่อแม่:WLhtgDfehui6ichGkdiBfHi6hP
พญา:WLiEjSfsf4gLfChMfUfyhKhWho
ย้อนหลัง:WLhAg3hJh3k9iJi6jWh_iQhriy
เพื่อเป็น:WLhKhKi8ixfSgagyh-lBkQloiq
▁mechanism:WLo1nQnIqbm3iTiTmwjGjvinlW
งบ:WLfygCfvgAgfh1iXgYghg3i6j7
ในเขต:WLiXgEhNglhlhwgVgqjUh1jfh_
แทงบอล:WLh7g-echUdofhicgEh6j3hvjx
ผิดพลาด:WLgdgRgqhDiXhNiTh7h1h6g-hM
อย่าลืม:WLfZeuftf3izgdhfgMiEiTiFi4
เอาไป:WLheihg-jfiOhpiYh7gPhLhNhl
ประกวด:WMh6ihhPi3iBd7h1hKiqiNithr
บําบัด:WMiii-hQh5ioiUhRhRhmjOjTkP
ก่อนหน้านี้:WMfyg3iRiTkGidijhuidf5hYhZ
อํา:WMgajXjshIhfhgifjtg0gfiji9
ลงมา:WMkXj4laing9inljkSiujxkTiB
การเรียนการสอน:WMj-glh-isiWhSjlheijihkUlR
เราสามารถ:WMjxi9jkjVghiAgrjqkQk0i-jS
ความเสี่ยง:WMiyjLfZg2iYhviekYjJpbgRka
ผนัง:WMiUgohRjLgJduiWeofwg5gBhF
สงฆ์:WMjodrhMfJf6h3kegbgefKlyhd
ลาด:WMfujHh5g7goiuhehRgcgRhPiD
โกง:WMePh1e7iFdUh6jQibgfiigYhY
เกี่ยว:WMiqi_iUjNjYhzivjmgghXgFhm
มานาน:WMgggJgpgPi5h2f4h_hFg2jSgr
ผู้ผลิต:WNjrhilhifeAfKgtePe9fDdmgl
ล่ม:WNjmmdliisjNkQitiRfwfrf_gZ
ความเข้าใจ:WNjjjYjvjcjakbl7meiij_lDk4
ตัดสิน:WNdgkhhtjLixmuokqYnlovn4jR
ไฮไลท์:WNhOiniMiMi3kYirhghYgtjZjN
ราชบุรี:WNiRmxhEgah5fJeCjSgniTf4hM
แหวน:WNg_fceeiDidg3hBgQh0iaffhU
แมลง:WNfAgSgXfjgseRg4dhdqecebgS
การนํา:WNoKmqmonMjQlOkSnWkHjroMlH
ไปสู่:WNhohwhwi9g4hZgfhngsgjiZhw
เบาะ:WNlKiOhciQhzkHgLhbi4g1kdiu
ปฏิบัติงาน:WNkCiRhejLkGiTh5iEfPfMimk2
ของขวัญ:WNf-h_g5kKgTg-huhUg4hNfafq
อาศัยอยู่:WNiKfgg-ggg4hKetf4hIgdglgU
รีย์:WNiJjCiAhxgpiFfYg9ghhEg0gM
ดอย:WNftgVfChQbvePfoe5fukHffg-
ชื่อดัง:WNgciYiDffgqireDhlibibjYdK
เศรษฐ:WNiGi2hdg1gRigh0h2geichqht
ซิน:WNlUljormEgskdgmhKhxiIhygE
กล้ามเนื้อ:WNoNnBj_gvi9iohlhieAgihBgy
สมาธิ:WNmgiFeLfRknj5kuj5iWgNoLpP
ชั้นนํา:WNgmh2g3eQfjine9iDiliukXgr
วันจันทร์:WNgbgievhij6gViEhagphLfbhY
ล็อค:WNgpidhVkSifiMgTgLhDgPe4jS
ที่เกี่ยวข้องกับ:WNiuj9k0iMkmk4iZp7kPkPkliR
งานนี้:WNgRhYgQiph7fEfxgwf6eghNf6
ได้ทันที:WOgEjdf_i2jZhtfKiXgdhagghq
ยังสามารถ:WOiliWi8h2hRg8ggjkjXjuiUgt
▁รับคํา:WOfnlAhnmFhrjUi7lXj4jNhMhI
ด่า:WOgci0gcf0hEjFiulshPg9f3fn
ฟิต:WOhgihhDgshBiJgMg0gEhOgshN
สมุทรปราการ:WOgndkabc5cqf-bvhZfhfThhe0
เค้ก:WOeQelgggrfWhfgYgQfQcYfrh8
พงศ์:WOiPh_gggHgnfKfNirh4h7hJhQ
แมนเชสเตอร์:WOffhqf1fQbditf2fgbacadHdF
กรอก:WOg8hjhqjKitiqkahIiRhWg6kr
ขอแนะนํา:WOhCfdjFj-hKkWgqkipVs-ommc
วันอาทิตย์:WOiyesgniGj9grjAhNgIgJf2iE
เราต้อง:WOhghahkhxhPhPgyh2iuirjUh3
หงส์:WOhyhdekiuezg_hRdUeqgxfBgH
เครื่องยนต์:WOqYkNmqnAhgh9f2i3iEiIhahR
คลัง:WOimhAgRiBiJhPgrfcfbf-e_fs
กเกอร์:WOgPhpe1hZf9fzgge7fTfef2gg
คาดว่า:WOikjhhShcjJhrlmlhi4iBlsmU
ตรงกับ:WOgBgzhug8iWifjFjeikhHh1iL
เด็กๆ:WOgHeViQgmeihYgpiMfGdIiJdU
ในทุก:WOgqhPiIh1gGhSfVhTixg8ifg8
นะค่ะ:WOgzh6ijhyh9jhjDkPi8iLi4i3
อย่างเป็นทางการ:WOeniJl3iyejjmgHhtjjhYiXgQ
▁สงวนลิขสิทธิ์:WOgGgtjxhafqf-eMg8jOh4hDgJ
ปรี:WOhPh4gqh0fpg_jDhrfQgEg0iB
ใช้งานได้:WPkfhQjRm7iSiGhVjAiAjzf2hl
งั้น:WPhZjmmplCkvjrkXmeiugliVgh
เพียงพอ:WPiQgqhJfKg3kEh_kEkykKlVjX
จ์:WPn1qXronTislFkujmkrkOiKf8
ที่ชอบ:WPhChShugZhfhghXlPjhl-oMmn
บางครั้ง:WPgtgcgagqkwg5h2lejMkihXgd
ในรอบ:WPishbhog_i0gziVhnjAiCkqhW
นายกรัฐมนตรี:WPiPdji1fqfXjhfKh2g1gCkLlD
ภิกษุ:WPhwhshHe_jdhvk6iLgLfXirgr
อยุธยา:WPc7d1dbbwawc5dpcegaf_f8fV
อิเล็กทรอนิกส์:WPkmizlIlSiPi4icg5ggh4fgjG
ภัทร:WPjokniKhXekcEe-hGi3g1hHfu
ากร:WPgrisi3gChDi1iSirhygWhBgS
ความต้องการของ:WPiJg3hOgtg7h8hdjxjCiyl1jt
บางที:WPhNhghKhvjxg8g6lTjDkFf5fa
ควรจะ:WPfLgifBgSiIguiCidh_jliXh3
คลิ๊ก:WPgeg6gXjDh9hdfjgdi1h9hiiT
ชาร์จ:WPl8iFhpk7h4hih-hBiWiGhkiR
จากพนักงานของ:WPktluu_pdgqmlhqvWsYlpllc9
โคตร:WPhVhxfLfwgOhqjegKfUeVfQfN
ตอบอย่างรวดเร็ว:WPfujEh2jUghjWkZlwgQhcdZfH
พรม:WPfkffgDf_fLgQgaeKfeetgcfw
การบริการ:WPh1f-gqi7fUiYgihRiijPkijw
ก็คง:WPgwg_gMgTg9fHgDhGgeg9frf6
เกี่ยวข้อง:WPhEjRiph8k2i6iRlfgOhNhRha
บุหรี่:WQi3kAhehGdngleGglfohofcfT
ล้อม:WQh9l-k_jghrkRhtkghShNhDg1
เห็ด:WQhmgzkThfgRgmeleqgTgUgxdt
สีชมพู:WQg_gFfefihke2hCglfMe_gnij
ซัน:WQgjhKjoiZhHhEgBglhHhEeegk
ดวงตา:WQiZigjRhVkUkbh1iVlLlTmOj2
พรี:WQh7i8jTjaflgsihfFjphukCii
สหรัฐ:WQjFjGkViihmhDgQepeme_eQfD
กําลังมองหา:WQhagAhTgagnh-i1ktlDnWlniQ
สบู่:WQhJf-h8hVgnfuexefeFgCeQew
วัฒน์:WQhSh2jfhHe_iCiuh5hThggxfv
โรคผิวหนัง:WQg3iQiqgmi3hafCg-gmgyhohh
หัวหิน:WQc2eSc6fFdLeOfBcSeGfagMjF
กลางแจ้ง:WQhPfgfugQf1gTfRhLhAhLedgS
หายใจ:WQmHimg_h_kJizgwidgFfsiWix
เกี่ยวกับการ:WQgyhDh1hVhuiEhxjahnh4iHhd
ขี่:WQiMglgFiVg9fjf1ggf0f_e3fu
สื่อสาร:WQnolEjwt2ktjbjjlhhzikiwj6
ในยุค:WQhch4hfg3lbgOezgGjxgzhIcZ
เหนื่อย:WQkXgqeKhVkbiwkZfcbwedglhM
สุโขทัย:WQbua_ezhhgdZkfAZ8dMeDcLfh
เยียวยา:WQfPiciIjWjrnzlYm7lznhlwnl
ตรัง:WQhQeWapgacPgYctb7fYdOfaeg
สาธารณสุข:WRizh6jngdjMnidGffeaisnwj7
เย็ดกัน:WRhxingli7ivhTgbipgRg1hugo
จดทะเบียน:WRfQe8f_gpgyiohAguf3grfuiH
อัลบั้ม:WRfmfvfGh7j-gzhWd_f1eAijja
ดิจิตอล:WRd_d3e6hscCechAaOdSg0dZfr
ปั้ม:WRlXgjiCjKfugAgqgXgDgShdhY
แฟนเพจ:WRjChohui7g0fge7i0gtg3iSim
มืด:WRnLk9mbpvlOieknjNi2gSjdgu
ผ่า:WRhJgyhGhJgOfpiCgmj6ith5i3
หมวด:WRghiViSiZk1iehWiNiMgchmhS
สอด:WRjIhpiEjrfxfGiWglh4iRjpj5
ตัวละคร:WRj2mvmGjfkGgkeLmLjqg_l0gl
เวีย:WRgwgegmgNgKgKf2fFg0gme1e9
ในด้าน:WSiYiEjAhki6jziJmajEj1irga
คงจะ:WShEhHgaglhnfngqiagNg9fNfy
เทรนด์:WSm6kWkPkyjPiNjIh7haiYkzl0
เพชรบุรี:WSgobgbQa8coarcTczhUdThmiE
แพ็ค:WSkKhthciJfwgOezhjimiziChl
ทองคํา:WSe4hGfMhBhEhEjWe4gMhkeLgP
แม้แต่:WSjAiYmei_hJhpgamEnIkwkpe5
อีกแล้ว:WSg8gzipguhKhAgmgxgegGgbfG
เอว:WSg5iliqfwf9gsiog8g4gdgqhb
วิชาชีพ:WSgbeJfpgdhniZflhGibiCi_jQ
เผา:WSibgAg1gcfke0g_fceHc6eHel
แทง:WShUjOfmiSg5hMjFhkhSjgjLko
ด้านหลัง:WSg2exgbhhgsfsf-hOgFfzfjgt
มะนาว:WSh8hHjCgVhSj-h5icehfCffiG
วิหาร:WSf8c-gtgSf9hzjCgxhqfniUgm
เกย์:WSkBoXk4mQjLiqh9ixfagmdfdL
เอาชนะ:WShFmtifgpgAiljli-iNkfmRir
ถึงความ:WSjPjelbhmf6htk7j_kRjlmLhk
โดยเฉพาะ:WSioiUjygthYjFgBjvl9kclVg7
มีประสบการณ์:WShYeogDgijOiBhkirh-jOhzhG
เล่:WSiFiyjqjXhFhGgQhkhThihwhH
นครปฐม:WSfjdHesc1eBeodxd9gxfnjVjQ
ปลอม:WSfDhWhtgyc5jbi7f8hohPetfx
สุรินทร์:WSfNh-jzkVdYlLdUgthjfxkFfP
ฟังเพลง:WShSgff8iYhjgMhhgThbh5iAhw
ด้านบน:WSgGfMfxfPfGgqhfflgLfpe8fq
บํารุงผิว:WSj1hDljexg-fid-dVfhhxjUjA
แอป:WSkRmjmcmLmUiDkmknh_jjiEmF
จะช่วยให้:WSili2kNjUiCjGjnlFjbk_j4je
ต่อสู้:WTizktikgyiYh9hKizhXkTj1hw
ทางบ้าน:WTgHjJhziIjOi1gxmfi3h8i9h0
ในที่สุด:WTgkhNhsg5hJhlgxi0gVhYh6f2
ราด:WTjBmbllh_gFkVgHh0hNgThVgr
สีสัน:WTiie5iwenh7fagSiOhpkrhOhw
ชัก:WTkTk4kFk4iljliDi8ftf0ihhR
▁medication:WTiqnkjmhIlgmnhqiPhslVlIkf
มนต์:WThIhRgdejiohoi2hjf0d5iPhU
ได้รับความนิยม:WTiykEf3gKhphqhajKf7jelNlB
สล็อต:WTfqfKfTiQfQeJfdcZgqfVeofj
แบ่งปัน:WThAe4hEihhJhoh3i0hdkBhkg0
พรรษา:WTl-i7jRjYixe3jhi9jPiviDgN
ถั่ว:WTjSi9k_hFgPfYgJgahhh3hTg4
มาร่วม:WThKi9jlimePfnflhimBlamUif
ที่สวยงาม:WTfHe6gSe5ddeifogOgjioiEgn
▁หลังจากที่:WTfrgyhOhRjvf8hUh-f9fXgzg_
พัด:WUj3gefDgzgPeaeyg7fLe7e2fg
สวรรค์:WUfBf6gPgIdpg7eoenicgXgXfD
อุจจาระ:WUifkdjBgei7i2gEidfEgLhEfG
เดือด:WUihiTgQgIiihlfAh7ffgphZfJ
เจ้าอยู่หัว:WUkKj_kIhYjXkChsjafefNj9gk
ระยะทาง:WUnXh2jrlIiZi1l5jYkZlNjejY
ปั้น:WUhugqhjgqeZdogCefexdwfYgl
ในการรักษา:WUh1kkh_gjldmDjgj_iqkxobnb
ช่วยลด:WUkHlLnUijgCjgn3lLkgnCjykw
พรหม:WUiYfzgkgocNfkipfskMikmIi5
ฟอก:WUhphljKhecqhTiLfogehXgKgC
ทรู:WUhvixhSkweLhChle7iBiekMmU
เพื่อดู:WUgThShEhKhvh0iAhlhGhZhfhm
คลิกที่:WUhMjGiVi-jQiChqiTiqidhkhu
ปรุง:WUgtg1jZgggWfdhqgihPgUh2h2
รับสร้างบ้าน:WUgcesg2gUdBfid1gvgPhthmg3
ซูเปอร์:WUhUgpimh5dCeVdYdciUhciFet
รัตน:WUejjpg-gFfciWf4gdguf5iBhA
เมื่อปี:WUhEiIm-jeiiiQfzfqjGf4kif0
การจัดส่ง:WUsHjqqDrciZkglRlrlKnAkmjL
การตรวจสอบ:WUhIgshHg9iflXmRlhiykfhykn
ด้านหน้า:WUhvfngdhfg4foeMg8hggkiMhS
ที่สุดในโลก:WUgyidjLgHjdhph1hceCgVeufG
กองทุน:WUkIi9jEh5iNljhqjdl4q4mvnK
ศักยภาพ:WUk9jfhFhwhjizgdjTkXkGjDhr
เฉลี่ย:WUiKgegngOjIhvlfjQkulCjZi8
กราฟ:WUjfkViYlVjwi3lyhCduhXewj4
แวร์:WUhEhZjPjdf1hHfKf-f8igfcfz
อีกมากมาย:WUkohXkLh9chhpitlBnhosnuf_
อีสาน:WUiEj7mDfDg0hVhvgReFdIfVcO
และเทคโนโลยี:WVi0f0huhnhCf6fneffJhKfSh8
รัน:WVi_koirjAhLi6g0hXh4iPiehx
ไม่เห็น:WVhGg9hPh9ijhIirhGgsgBfff3
▁concentration:WVnykYi6gUjCj2iNj6kNjSoTlu
ยศ:WVjjnLjegyiqi6hujtiziHlBge
▁assess:WVhIgLhjf6g9iDlSk1i6k_jSiy
เซ็กซี่:WViAgze0fae-e0f4eKekepeAgF
เวียดนาม:WVileThegOeTbSeEcvi1glgsed
เสื่อม:WVoPjumMjkmxjdllkBfFiOd4c9
รับประทานอาหาร:WVk9khm-gUgXhzghiSkTjvmoiZ
พัฒนาการ:WVlwlIjdiwh7kBmakNe_hMjSkc
ยืด:WVmAkbk_kAhWl5krkHj2kRjSj8
มีแต่:WVgyhii4iUhViPhujHl-j1ifgJ
ยั่งยืน:WVkzgCjtgTg8hBhAiIgXiNhviy
มอสโก:WVgae7edgIZRf1dSc2fReFg8iq
ลาดพร้าว:WVbfe9dQfYf6epdZeLe3ebefgE
หมวก:WVgCgLekg-f9eqdDfZexf0dOf2
มติ:WVh5kfjdhjlhoBkVlzjcitl7iu
ืด:WVlioKo3l-kkmolZk6iii-ihiL
ในตลาด:WViIgXfvhph1hBgogkf9iFglhb
ชิม:WVjckFoxkZgoiIisi7g2h8h5gO
ยยย:WVj2mtl-lXkeknjPmfich3jlhm
กาญจนบุรี:WWd_cicUd1fjgMdigVfffsfQfy
ประสาท:WWnNp9oSphkolsjUlogsiEkOiE
เถอะ:WWfogrf3hPiSgSgig9gZgWfvhH
เมนต์:WWikj1j9iGiPidiVjJg0gMhVg8
▁ไม่ว่าจะ:WWhbhhlGjhhyh6gdlsogmOkwhI
ญาติ:WWf6iSdafmmliXh2kWgIh9jPhm
แนวคิด:WWj6ibkslDijk2hCo6ouo-svmb
เลเซอร์:WWiXiefMhEf9i1egfIg2hfhLgp
สุก:WWhDfIhWhMgofwg6fsgFgfe-fO
้นท์:WWielEnGjDiUjWjCiXhlgxhmhx
เว้น:WWiKiTiyhEgDhViGialJilh6gw
ปกป้อง:WWj3jnjhise5hgfygigQjAgOl4
▁ยินดีต้อนรับ:WWe8eVeVg5fxeGfuehe3eieKgE
มอเตอร์:WWpJkJkTmrgehEgzg7gmgFf6hR
ออม:WWh4f8jNhogYhBgse7gAhZgyjG
ปริญญา:WWk-jCjHlQjvj7iilDhmgolOhP
กระเทียม:WWinkpiwhijxidhviFfEfghZi2
ถึงบ้าน:WWiDgUg9jphGfUf8hvf_f5gzgS
เดช:WWjdnFibhhiri0fyi5fQhch-ew
ผู้เชี่ยวชาญ:WXf7fXgnfjfvjQhjhdhBhrh2g-
น้ําตก:WXhOd6dOd1eoerhvhGeUgFfehO
งดงาม:WXfNenfydvd6didyeBhAhbiBfS
พิสูจน์:WXinjEh5jFhQmNlxlPiIjMhEiH
ค้อนของ:WXdBf9gZgfbUg0eldfdVdTd5cc
พรีเมี่ยม:WXgvf6d8f3eUdUe2dGf3fJfQez
ลําบาก:WXjAh0jyhPgQjGirkUkxjokXgG
ผิดหวัง:WXfbfKfwgEgDhsjNisiEjyiRhr
ปิ้ง:WXhFfxgjgOekf1e1f-ftfogMf6
แอด:WXfPjXgHifgwgkhxhZjnjmg-iJ
สุร:WXeef8flgxeIfNeBckcjb_fWd0
ขยะ:WXkidFf-ghgDfIeHgCe8f3eBco
เตา:WXh0fKhHgYfAgThDezfnenhBgo
กว่าเดิม:WXhJhUgwf5ghgiifgshBhngwhe
ออสเตรเลีย:WXf_czfqZtXjgLdjceixhXc-Ys
แบตเตอรี่:WXnHi3jEkYg-g7hJhjh4iagAhn
ไลฟ์สไตล์:WXjGfug5gkh2ggbJf1iYijimhy
ละลาย:WXjVikjXhYgziJjRiXfahMe9gJ
ยกเลิก:WXeDhAf0jIhciHjZgRjUhieDiI
หน้าอกเล็ก:WXfSd6eReidAfYg7gUkDirf2hV
สุดพิเศษ:WXgChbh9eogLhLfJiDoClHl4iE
เป็นไปได้:WXkBj9hIkljekMirrXnoo_icio
หลังคา:WXhJc1e9gtbedic4fDgjgze_gE
เป้:WXjngohHgiebfMgagyg6gzhIf1
บอน:WXjAjtlBhuhGh7gqh2hVigfugI
ความเสียหาย:WYibcbfYfUkjgBialGgrkUfehi
เกิดความ:WYi3i5ikh_kBjYixlngWhjjuiB
ชําระเงิน:WYgzhLh7isfbjTkri1jfk6kLjC
คอนเสิร์ต:WYkbfreUixi-hafUgRfeaAhJgK
ซีรีส์:WYhJj-hcj5krg1fyfwfaf3ikh-
วิศวกรรม:WYsQhxp-pMhCgMfOjbhhmLj1hl
กิ่ง:WYikkTiLkLi2jbgOjUhCiFh6gS
สิง:WYkvkEmZmMglhbhnjTgsd8hKfa
กาล:WYhIh9hNhCmghwhsiEh3gzhmhQ
▁preference:WYhfhnglgRhthCjWjjnXpUn3l0
แต่งหน้า:WYeVe6hleoe2bpeVeKhufFkSlf
กราบ:WYf6hRgMh7hbiKjqjchegPicim
เบื้อง:WYfgi-iuh5hhjshqi1f-enhwh7
สมุทร:WYjkg3iziRe8e4e7fojIg4hZgm
กุศล:WYhggaeMgwgwh_hXiaeOgPhcg5
เซ็กส์:WYjXj_hokSkChugwhffAfgeifh
ลําไส้:WYnEm0oKlChpiwjKg3ephkhpgm
ชื่นชอบ:WYgbh_fZfmfwgyhckShwkhkijl
ที่มีคุณภาพ:WYj2gplBgvfukRhBjpkOmdkAhr
สกัด:WYkYlzk7i4gekSi_idi0jujhid
การแพทย์:WYjsmji_h9nKriiSh0fgidmDkd
การประกวด:WYixi4kqjBiEecjBjumzk-nUih
ยิ่งขึ้น:WYhbh5h9grgMhciqhEhDhhhChZ
ด่าน:WYhdhMfKknfAehhceyhfiyhGhf
ไข:WYiIlZk3kAi7kukxkChXhTiZjq
▁interpretation:WZkBlBmFkVi6mptNrUjZjmk6jJ
เบน:WZjljpj1iEfVhJhYgvgFgPeve0
ลิเวอร์พูล:WZh8ilfphSdij3ggd-gtkmgTeo
วัตถุ:WZj8lxmAiPktjbgCkDj1h_g5hS
ขบวน:WZpzkCidnOlFghgZg6gHfairhV
ศาลา:WZiNgPiAikhLfoeQhcixgol5ha
หก:WZiqiRjijFhphkh0f5eAejeLe5
ตอบสนอง:WZialxijkVi3igjTk2gniQhrjV
ขีด:WZiXi_g9jdhAguh1hDiKiogTgc
อุดรธานี:WZiNa2egbSaqeTb4bvhniQgidt
ซิล:WZiCkNj1lZhOhdguf2g0hagMf4
ทัย:WZhSiDgegai0h8g-g7fDgciDiN
อย่างเดียว:WZg0hQhSgthThhhThciphqg_gq
น้อยกว่า:WZiHgxichZhBhfjihskBixhNgQ
แม้จะ:WZjZiykdh5iOiHiPl9lFjHjag9
ไซต์:WZi1idi_i7iKjtgdixivhviOgl
เจดีย์:WZfXelfJfAcKh4h9fFf-hOhQeW
โฉม:WZgvg5hEgVe6fQfigNgihTg-fQ
▁คลิ๊กที่นี่:WZfwg_hphshLiUgshviziYitiU
เฟอร์:WZhpi7gNgygKfSgZfBfbfTfSfQ
ต่างชาติ:WadNfRdEdLgGf-i1hKhAfogteP
ถูกใจ:WafYh4fqfzgzf-gVithCi3i4jQ
เป้า:WaiHjKglhrgli1iPhciNgUnsmo
ฮ่องกง:Waf7dMc5dwXkiabsdWfUcreMdd
ปัด:Wag-iWhSjig3h1iJhQhOgOfbhR
เวย์:WaiqikiHk8gvjXfrg4f9f2dufM
เชื่อม:WaleiQi2l-jQiZiliyiikDg6iA
ส่งผล:Wak2nMkWlInekznAqMi-lujakE
เกษตรกร:Wal5g-mdjofjfwi2gNhbicf5gX
ตัวเลข:WafQiUgsj5iyonsRjPhjkKlOmu
เป็นสิ่งที่:Waf7iDh4hGhQhJhNhufrhohzg9
เวช:WaihkxiSg0jumEfGgWedghjMie
ส่งผลให้:Wakqlkl8kgkkj9lzk9iKisjFjj
เลือกซื้อ:WaflgShLgZgEg7h4gijvlPjfir
สากล:WafRglfif-ggi7ivfQgHhqg1gQ
ผัด:Wahnh6hyhMgOigjHgtfUg0hXfD
ผ่อนคลาย:WajbiZiNfqiLi6h_i3lIoMminZ
กระโปรง:Wai1fBfKh_f-fHgyfahpf-hgjQ
สะท้อน:Waj4iljimOhoi9ldkJegfxeSgU
ภายหลัง:WagJf9gUfpiSgohwibf4gegzgv
ลิขสิทธิ์:WagJhdiOg9gJhYfngKi5iXgihm
เครือ:WajYkFjejOiwhugGiRizkJjLhl
แหลม:WagsgAgsi7hFgPf3h3hohdinio
ติดเชื้อ:WakxiAhZjnjCjjgMiAf0gGf_eM
เคล:WaiSjXidjrh_jhhPgLgwgZhwg3
ถือว่าเป็น:WagFhChGgtiGgyiJiQi-i2jZhz
ถ้ามี:Wbi7iejkjHlYksh4oHn9kui1fh
และพัฒนา:WbjjiwjbiVgkiMioiagihSiCiZ
กรด:WbnyoOqGm_jNl8j_kzhbjag2go
รัฐมนตรี:WbhkgKi-gDgDibd7ixiWgOildU
มันส์:WbldoEkLmSk1i6hJkHeDfFgUgM
ได้ผล:WbjvnEkIlGjLl_msmGf8jAk9lx
จัก:WbhamCjci7hdjjhbh4hehogyez
หม้อ:Wbj8hjkkjOh8hGiOhzfefug1f6
เหลี่ยม:WbgigqhphXfggcf3hJhohphefl
พันธมิตร:Wbj_l8k-h5gWiAfdjiixmFi5hx
สหรัฐฯ:WbiXjtkDgierh0fPeTfieWe0fB
ถ้าหาก:WbhUixhFjghxhTjFkJpZo2i4is
มีส่วนร่วม:WbiihthbiIhNg3hFjOg5jViMiE
อย่างแน่นอน:WbjFlhl6iTfnlGjEmWmBmxlWhw
วันศุกร์:WbhgfUgJhWiVfbgTgCgCgtfgg9
กาญจน:WcgVieg_g9g3jBgXiBhrhHgkgn
โพธิ์:WcjKgvgef5e0fHf8g9f6gsgMfy
ไวรัส:WckljYhxkeiHlef5ghg_htg4fA
ใช่ไหม:Wcf_hOhUhQhHgUg5g_hWg-gTgd
พระราชทาน:Wcf4gPf7hVgOgkhRgiiggUjoh4
▁recommendations:WcgCeRf5hwhAixjQkuodrapNob
ลูกสาว:WcfXhXdhiLhshjfAh9iffOhIi9
เมอร์:Wcg9iLf-g1gAgSgJfcendvgBf8
เลขเด็ด:Wcbyh5eLg5hgiUmqg7fmiPi7lT
พร้อมกัน:WcjLjKi0jwlwgNgijPkGjRlhiv
๊ต:Wcg2h9h-hFhOiIiTg9f4fjhKhK
ลําปาง:WcgfaehSgVehghh4h_jCgveYhk
สหกรณ์:WchteahdiJfChYgCecgqi5exc_
▁อิอิ:WcguiWkeg3h4hjjAlQhzgigfhK
ไทยรัฐออนไลน์:WcgzgRgAdtieikdne-dNchemhv
ยํา:WciNkJjVhffeinh6hsf1ggiohv
ร้องเพลง:WcfYfrejkajIhWm4hFhlgmiZiM
เป็นพิเศษ:Wcjhg3kLf8hRhFgdjepjk6nIh9
วันละ:WcjLjKichmh-igjAg9hJh4iLhT
นครศรีธรรมราช:WceqarZobheld9eIb8fNdMgQfO
บริการข่าวไทยรัฐ:WchXiCjEgbjQikgnhWere8gCgI
ฝัง:WchKh_hdi1frfxipfAe4elhZg6
พุ่ง:WclelIfviBhkjCj7jAd8eze_iy
▁โรงแรมใน:Wdeufle_fzgVhZfnfWg_hLgega
ถูกกว่า:WdiOhxlTjVfYjcmXi7n5n6kchb
ชมพู:WdhhhlhSiCfsfsgkf_eDeYfEf8
กระบี่:Wdebe_YmdTcZe2d0c7f2gDesfO
ภัณฑ์:WdkEiijRg5hNghfohbg6hRgrgf
เพลิดเพลิน:Wdg6gogUfUfjgugTjDiLmticiz
อาเซียน:Wdi8k0lxi5i8g-gpimiihojviD
เหรอ:WdhZnfnHlDmvjkjbp_lVjeh9fo
ใย:WdkqjjjekOiphphJiEf0hIfcgf
ย้ํา:WdhSiJhpiEfwiTiAiDiIgkhggp
▁ซม:Wdfxd5hDfqgtfqhPfNf8fJf9gh
ทางร้าน:WdhUhPloi2eTiKhRiEj_jHkNiN
ลูกชาย:Wdg8h_fakRibjbhbjOfQcxd-hR
ทําบุญ:WdeZZabAd2eVfngXfNgAhniYiG
๊ค:WdgDhwgDgMhAgvgCfidJd8eof2
กับเวิร์ม:Wde2gMfFfbf8h2e_fheefKfmeh
เรน:WdgkjtiMiAhyh3gDgUgigFf4fp
ไค:WdgVkFjZjGg3iIhnhphOgrhAgD
ประเพณี:Wdhyd4fWe0i_eHhdfFgYfJgyhf
ฟื้นฟู:WdkRhUipjEhAh-i1jEhmkUi5jW
ขับเคลื่อน:Wdp_jph_lphDh6gwiPgkgjjKif
๐๐:Wdg8glf9hLgCgVhIgFhRgnhWgI
ชั่ว:WdhWjYgahqgEfwhrhdgTg9g1fe
ค่อยๆ:WdjJiqhNhfjbf0jSiNgKhCiYjY
ปลด:WdgvhohAhogNiQhjfmhrhVgIih
สมเด็จ:Wec-ehddclfOfBfZdOdhcNiFgU
ต้าน:WejgmEkQi7hdihjJiBf5gtgMhz
บลู:WejqgdjBledug-i1frgkhLglha
เจล:WeoInYlemekAhpiQe6gMh_icix
ก่อนที่จะ:Wefbf-g_g7hFgIgzgJh6hGh0g5
ยูฟ่า:WedvcodCcBcMeQfudRdrfGdcez
สนุกสนาน:WegTfneceygCejf2iveYkAfKiC
แถบ:Wej1kbkqjfjZkNjEi8jYkOibj5
ถัดไป:WefCgzfGgQj5gugNf9fYe3fDg7
หลอดเลือดดํา:Wekogye8h6gZhphbeGfFe5iffg
ของจุดเม็ดสี:WehHgbhje8dkhagQhifGhdhXgP
เตะ:WeiLmIhuivhgmijGlfh4iukPiV
การวิเคราะห์:Wej6memXjvlBqsr6s1kPm0mNoY
มีลักษณะ:WfjGkRlPiyj3kBjammjWj2j7hf
ของตน:Wfiui-jci8h3hDf_kKi-hzkahX
ถามว่า:WfhPhakYlIhTjdmVn3kalMj1hC
ที่ได้รับการ:Wfgziag_iHg9iBh1hmg3g6hJhO
พิษณุโลก:Wfemb8fHeBcRbPbfbnf4erdgb-
โทรศัพท์มือถือ:WfjkkMhdmMjUgwiZisjYkUiQkp
ชายหาด:Wfi5eJe0eRgfhsf4jBjwkmjSi2
ฬ:WfigjTkckviPi5juj1j3iVkUhv
เท่:Wfkak7jdhIhqhYfhiufsg4g6f1
กระแทก:WflDilhFhfi0ivgAl9jKkIh2go
▁อําเภอเมือง:Wfgmd2cqePeHdeeTd2b1dBeyf3
▁พร้อมทั้ง:WfhXg2jaf9g4g6hDjIkEi-iWgW
นุช:WfiAiQiJhDexfbh6gAfreVhvgf
ไห:WfjFj-jniefxirhahffcgSg8hP
เป็นหนึ่งใน:WghwjXkgimiOh5h-i6jejxi3hc
เองก็:Wghbh_jIhogig5gAjKjYjJkCiH
ฟอง:WgjthNhmhkhQhDhWhogNhDfNgu
ตื่นเต้น:WgiOi2eZhRiMgDigiXdZhQfUiK
สนทนา:WgglfefIjOkDhvhsk5ejfah_iX
เยอรมัน:WgfriTi-f9f-gBfZfDc4evdHbQ
ไซด์:WghjiYiehaiDiUgshUf6gGfigq
เครื่องบิน:Wgm8iXfIikgVg9gmiCfUc7gVi7
แอส:WggMlXkDiQffhggEhjfUgLdqdV
เรียบร้อยแล้ว:WgfZfVgggceZgogwgKgYgCioiF
ที่ยอดเยี่ยม:Wghvgti-gzdOiDh6lGkglOiie-
ว่ายน้ํา:WghrgKfJeqfkf0g9fPetgHfDiW
ร่วง:WggTiSjDg1jxhwjCiMhzhPfLf4
อัพเดต:Wghngkhni0jfgslQgZhKibgel9
ป้ายกํากับ:WghXisfPhol3h6iJiFiVhBgMiP
านนท์:WgiAiIiigIgrhZfYiChegUg8hQ
▁แห่งใน:Wgi6hAkBgbhsiFgrjvjYiRj4hT
นักร้อง:Wge9hbgghagOhYgnfJhffXhDgD
ไอที:WggYjKjIiTgojNh1hhggithoiR
ลุค:WhgLgQgHffiZgafPfugjgCfShA
สัญลักษณ์:WhkgjUj7mOjshLjjhJi3hzfxgj
อาวุธ:WhgFkRfehhhuhUdngni2iqkEll
ราคาไม่แพง:Whh4e7hpfEfFhtjBhrlallh1gj
ปั๊ม:WhomiaiOjvf9gficfsf7gAhIj3
ผิดปกติ:WhktjPmCjsmVkIkyoInvmKmBke
เบื่อ:WhhJiDh_iHi3h_i2jQgkjxjki-
พึง:WhggilhugZhJibiFkPgrhrifir
คุยกับ:Whgyglg1lSjkh8hEmhjOiykUje
ผลบอล:WhgJgyhJhXhOi1i4hLfMghhwhk
ววว:WhgBgxiEgNe_ghgshchLengUei
เท่าไร:Whiph-iJipfQiqoxjbkTnbl6jf
ไม่รู้ว่า:WhgVgdh7hjieiNjshugfhagchF
ห่างจาก:WhjeiCi4ifiSiTj1ifklj1jbjV
ปฏิเสธ:WhgFmOhvkIhGkmiylukkjnfpfT
กุญแจ:Whfog7fuk2gEiRgZfxgAfTfghk
▁อมควย:Whe2gdgKfxhAhTgbiNeoeigBfj
รหัสผ่าน:WhfVfRdojlh7fXgLfrhch6g0lP
เดินทางมา:Whihg5e2ingkgRgJhlhdhGjphX
๋ม:Whibk8mfhmhLiXishBd1dViZiI
ครอบคลุม:WhkDivmDmGhakCjskGnul9klkn
ฟิล์ม:WhkbkfjElMhofmfWgMgZhufpe7
โทรทัศน์:WhkWk-nnrwgGiyjVg_kcjekhlU
คณิตศาสตร์:Whi8j7jxh7iJnItTm7glkWjBmB
ตระกูล:WhiLheiDjTilgHf8hQghhhiUej
็บ:WihMjEiogFiPjqi-hDehfse-go
มณี:WifpiYfLe5frgwhChJgNf6gyfr
งู:WihohjfJfogbfKkQf_cDd-cifW
ราคาถูกที่สุด:WigUhRfufIeKiLkPiGl6l9kqha
วัฒนา:Wih1iLhniHgAeHiOgZfDgKd_gh
สอบสวน:Wikwl_kojBi5oomvp-iXj_j5lV
ศิษย์:WigehTfxhshHhkf7f9eiephKgB
กอล์ฟ:WifHhBfJgCcykwgKjVe5kUg5fY
คูปอง:WihNgBi0jGbohEgZhOmqnmh6f7
บริสุทธิ์:WijwhHj0h5egihgsf1iAhhg2gL
สุราษฎร์ธานี:WigueTc9hnd-eMeic6f2fAg_ft
มีบริการ:Wih7eqhrjBfZivf2h7lWmWj-iK
การทํางานของ:Wiopmmqwqhlik7lCmlh8kxmIln
จนกระทั่ง:WigLhKhXhaiFgwhLf4jIhWjXhH
ช่วยกัน:WiikgWhDgtk7g_gFjQgMi1ieib
เสาร์:WijDfKhIigighAg0fRhdgQglgk
อินเตอร์เน็ต:WigyghgKjucPefd1hBklnLhMgw
รังสิต:Wihah2jwjteijog5jAjci6kZhs
กับปรสิต:WifahQgye4foiaewfyfIgKhofO
แสดงความคิดเห็น:WienfufAhBhbhth9kbf_hvezgX
เสียหาย:WimIlwoRkSizlpkznLiekljNhe
ใหม่ล่าสุด:WjhKhVhyhwf_eUhzeifqiQf3hP
ปราสาท:WjdBevdddNbEfdgfeLcSa7fDea
โค้ช:WjhZfKgQjTdZfMgiheeTcOf7ge
ขออภัย:WjcxeEe0gNjHhNikjGjEhsdKgo
ประยุกต์:WjmXlqo3l6jIj0npo7kRoWlClR
ตลก:WjfIgdf-e5hTgxhjmkc8gFcpew
เบิก:WjgeiAgYh2fikEicgOh1gzkniy
เล็:Wjhzibh-i7hOiihVgog7gPhGhS
แร่:WjmdjSl7h3hjjziDh0iHj9gze1
ร่อง:WjiGhDhwh9gXhUiCf1hOfjgghX
ป้องกันการ:Wjh5hIjgh6gXgfgBgbkWj2iJlO
หยิบ:Wjkhlwlik7iCi9hRjxj_kDkjjy
เฉลิม:WjllkSmjkvhUhHiah4fge7k8iE
แผง:WjigfvgzjCfjfWfOfMjBjTheih
บริษัทฯ:Wjkxh_lljRfKi3ejh7kikxkdjw
แต่ละคน:WkglgEftfOhOhRgqiDhTg7iShN
คนรัก:Wkg7glfSg2iRfzfvhgfsfQg4g-
ฮาร์:WkiOjNiggMfJhPdSeXgcgCgafw
ทุกชนิด:Wkh6hKi0jmhoiHfjhNiphAftfc
การติดตั้ง:WkkGgXnhmffmhxiyk-m8nnlvnn
เหน:WkiVjBkKiqjWjijTjJhDgeikih
ก็ไม่ได้:WkgdhDhUh6g1guhGhFhmg4epeL
ผึ้ง:WkghhefTg6hUgChcfOeSehd-g1
ผมบลอนด์:WkgzgIfRd6fcfIePgCgGgCfFgk
วิกิพีเดีย:WkhsgYpBh-gQjVh_l3lJjzjuff
สาวสวย:WkftfKeigyeydTdldwf-fUhAhO
แสดงผล:WkkbkKl4n2lvlimMm1hfh-jxlN
เป็นเจ้าของ:WkhIfbhqg6frfgdXhmiuich5gC
จากเส้นเลือดขอด:WkhteTdneMfVfCgwfqdof5fyeb
ฟอร์ด:WkjVimfThDeYeQefdqe-fVb1dQ
ศีล:Wkm2lzmlm6iCkzjXjVoMmildhP
สัมมนา:WkiHesgugwhtivgMipfOe4ibig
เกิดเหตุ:WkiRjvdsjMrWkXh4rFguiAkkmL
ส่วนหนึ่ง:Wkg_hciBhFiShaimiUg4hpg2g-
ระดับโลก:WkjAkCmljagVjhgkjyjskfljft
ซอฟ:WkfzhYkGjVfQiLfugQhFhZhrhk
การติดต่อ:Wkh5hSgLklkZirhFjthqjlh3jq
การสอน:Wliag7gxkjj7ihkPiqgjgaiUkb
วันเกิด:WlfdfLfXehikgWf9h1hJfUiChQ
เสียบ:WljYiKiEmJhygahvgShaiTh9il
ฝ่า:WljJh9iEjrihfLh4fxijfUhjh0
รินทร์:WlfLi4gbfegKhUeagCgHhNgefm
ปลอด:WllwnopVlbg0kNjQipmDkZjKgu
ใกล้ชิด:Wlm1hwhfiskhgaeCmwmclTnjlF
ได้เป็นอย่างดี:Wlmekenih_gDnNjAqClVn9pqi_
▁ร่วมงานกับเรา:WlfefShRf7ebg9gIgygOiRgeiI
อินเตอร์:Wlhxh8gtjKhNfJgxflgohNgRgb
ลูกทุ่ง:Wlclc-YubrdOaxfUdCehgCfLhF
โจร:Wld7gta7iicGdifHedexgegAhN
ยูโร:WlhGe5gSfLcpf1jyccb1dZc9fH
ดีเยี่ยม:WlgXhpgvgNe-j6hXjtihkHiZg4
เป็นครั้งแรก:Wlhufqi_jsh9dld6iNkkkVmEeu
เวท:WlkUmEjEhTgZiTg-gYf-emhbf4
ในอดีต:Wlf2gKhvgjmihfhbhlg0f0g3eh
การกระทํา:WllVm1kHkkkljKiDoSiui_kmmM
นิสัย:WlgwjOfJfUkSi5gnmHfxh9hNhk
แท็บเล็ต:WlsKpFmpplh3iCjNj1nHp0pBnv
ผิวคล้ํา:WlhHjEg4gQe1f-fdgGfsi2fUeV
โจมตี:Wli7iXeAjTiUfqf5ing6iMi1l7
เชลซี:WljRjrlInme8jEjcgEdohrhyht
แต่งตัว:WlhUgjflh1ibdfe8efh3f8g_iJ
กรุณา:Wlgtf6hviNhRhwhujTmEjRjUiV
คนละ:WlglhKhwhuhLg8kCjLiHkAjBgW
แจ่ม:WmiCjOipi0fjfwhFfKewfOi6h6
▁คลิปหลุด:Wmfbg4eFgThLfXf-gjfHe_eAgS
เย็ดหี:WmgwiKfmiOgifhgAfMf2f1gMf5
โด้:Wmcnh5dSetb8gQfQdJdxf0ePdi
ทีเด็ด:WmhEjegFiCf_iqjnh3hsigj6jn
ร้อยละ:Wmk7lCjXihgUjMlwkrimknkAia
เลสเบี้ยน:WmgdgMfjh0iFfThNfLfpfdf5f1
แซ่บ:WmgJhghPg4f_gIetfte3fWfpfy
อวัยวะเพศ:WmkmoXlPkvkDjykGlLelgvhlg-
เคารพ:WmfYgBfafYh4hTjGiriKg-hhjK
ช็อป:WmeocCfvewele1elc2fPexexgh
เต็มไปด้วย:WmksfziVgXe9gyfJgphpgUjGfJ
สําหรับเส้นทาง:WmmAjckFm1jtjUiCipjDjpj0iq
โหด:WmiJk-fQhmfThDgjgofqf7f4fi
ตอนนั้น:Wmf0hJhHiqnzgggxlSjwhzidem
กระทํา:WmkunwkQjJiYlHiZo_jniblPju
จัดกิจกรรม:WmlujFixkdh3gjfTj7iyjJmVli
ระบุว่า:Wni2mNpCk2isoXmMnIkYiJiAhv
สูงขึ้น:Wnk9kbiJgfgqjKnfjTh8jlkvlu
็อค:WngQiwiShQgiiBdegRgQfzgnfl
ศรีสะเกษ:WnhVj8ivlXergzfZe1hxgskWgJ
ภารกิจ:Wnm1jqgVljgZfCeUf1imgfrDoG
สงวน:Wnhsi4k4htg7iShEg9lxkektkW
โลหะ:WnkTish9img1hkgFfrgsfxfgfm
ภาระ:WnktgNgagkh1ggi_hTg-h4haho
▁evaluation:WnewfVezfQiQjZnTlWh_j8hFiq
ไหว้:WndBeucRd_fZfMiAffgpejhrj6
พารา:Wnibk4i2h9f7fhgzgkhSjNgTjV
ไม่ยอม:WnfNkHh4hzg2jiisjJj0iDhdgb
ทิพย์:WnfCiWe1g6g0g3gTf8hngngNgY
เคลือบ:WnidgujVhCf2fxgWgGgdfLhdg7
▁ลืมรหัสผ่าน:WndgfQgnighXeFgcfOi7hsgUi9
พัฒน์:WnjCkXjafwfGh3gyjkjHislwlA
แซง:WnhUg_gfinfffMhtfbgMfwhIix
ชาวไทย:Wndtg3fXdggchIglhghnfNh_h8
ผู้ประกอบการ:Wnleggm5jFbgfWd2g-i6lPjuhb
มัง:WnhgimjWfPgLiDg2ipgiglfofi
เท่ากับ:Wngailigh5jIhmnmh5g4iIggiU
ข้างหน้า:WngygGfRgdhXglf4gSgmgeh9hh
ปีที่ผ่านมา:Wnjhefjgg0hFgWiTjRkXiMlzhG
ความละเอียด:WnhrgEiQhDf-f_lFhci5i9mHlL
ท่ามกลาง:Wohlfdf7fuh-fcgAhvhrgmhBfO
ฮอร์โมน:WorAsxtoobmLi9j8mimTnqonm_
บ่าย:WomqfwgkkAiyc9gbfOgSftgzjg
กุนซือ:Woj3kskbmSfIiPfzmTddelkwgy
ค่าธรรมเนียม:WohlfhgOhtfUf9jniYlElugghb
จมูก:WohRiqjIfgg6mDeUi6hnfvlBiz
▁pharmacy:Wojrl7j_hiilleffiGg4lkkwiZ
คีย์:Woiyjkh6l4honCjAkDjwgdibh1
เงิ:WogIjRhXhjg_kMkKiMgthtgogY
เนียม:Woixjwl8i4gyirgoiNiSh9hZer
รวมถึง:WohRiUj8h3hZhohoiykdiTiUf2
เหนียว:WoiqhrhufPhuijgNjWiHinhLgK
อนุบาล:WoeEeweedzcigLfRdqfXgqd9f0
เชื่อถือ:WohOiAh1iPeglcjWlJjel7j3jo
แทงบอลออนไลน์:Wogzgwe2gQfHe-g6g8iilQhCjD
▁เด็กชาย:WohyiChvi7huhrh9hzfffSfZex
ภูมิใจ:Wogwf5ePeaf3fzgZfBdQfOfFhE
กลับบ้าน:WokNecexl2gseUf9gxezf9d4fL
บางนา:WohDfeghh4fghpeihzj4jeiGf_
กระทั่ง:WoiXjLkqiPh1ijjVjhkKifllhj
จุฬา:WpiIg4dTjQi4k5iLixh-iuiKg9
พลอย:Wpe3geeigWf_gififpg9hjeRfv
จันทบุรี:Wpdga2btdidYeXd7fKgidnfreC
ตุ๊กตา:WpedeJese1dvdLegeDeBd6crdo
เกียร์:Wpnjjwkdm0h8ffhBgegohhfPfl
ปฐม:WpfZhrgYfziIfzgGf0gIeoiMiH
ยอดขาย:WpiRkSigljixlSkmiIfohCkWjL
▁โรงเรียนบ้าน:WpgVeaiCgWeEe1gegeexfcfghX
ผัว:WpfIiOfahzjPhlkajUd_etgAhk
จุดอายุ:WphIifhchFfbiCgmg9fth9gTgG
จดหมาย:WpjUiLhlmYjGiviYlwgxhngMhD
การควบคุม:WpjJjHh7i2hQhVh-hUhTgziZlR
เงินเดือน:Wpe_hYh7ijhBlGmSj8kEkTjLj3
การตัดสินใจ:WpguhQfvgJf9jWi2lMnapkoBi7
มาฝาก:WpfUg-hzieiyfkgmidhzkbhyhj
๊ว:WpgtkblWfReTiuh3iqfjf_h9g1
มีอายุ:Wpfue7c2fPk7gfhPe9epdzeffw
คอลลาเจน:WpjYhMixhWgHhFdff9hukggDev
พระราชบัญญัติ:WpfmhIiXgGjmikjEiXi9idkOkt
ทักษิณ:WpjtkUi6mUigmlgJjIfcgvjdi8
โซเชียล:WpfJfpdpjtjlc-dRhMepgyc8hx
สุพรรณบุรี:WpfKbugthLd0fKdse9hji3jFiM
รูปร่าง:WpkniRmXfyh0hgkviukDjqj5mN
พลิก:Wpg5gGe_hof0gXkDfmfGhbe7gj
ชุ่ม:WpkpiKjmiQgjhJh7hygGg6iuh0
สาขาวิชา:WpiNhGhvhljAh7gwiWgOgbhMhO
ทุกครั้ง:Wqh1icj5jcgChhf3jlmok2kfh-
ขับขี่:WqvlmtpSrykmjJgcnmlhlljsjO
รัชกาลที่:Wqc5h-cYf2iVhccSeZdqdAhNfA
ศัลยกรรม:WqfifZgQgiebgseudNhqhfjOi_
เฮาส์:WqeHeJdse7foegdsd_cibqcsfB
เพศสัมพันธ์:Wqk4mTh-iCnojviTlWfFhgguic
อบอุ่น:WqkqesgLh8f4hMfijHhQhFgVe2
แก้ไขปัญหา:WqfwfUgJgdhciph1jbiZkZkek8
ซ้อน:Wqhfh2hJhbh5gwiHhihBithDho
บ่อยๆ:WqjDiViRhwkgiUh4khh_jYjRih
ภาคใต้:WqhDhAgeigjDiEfgffh-gkiggU
เงินสด:WqhpjVgph2hslNjaixiji5iLiy
เชียง:WqiVkYi8k6dxhcgZiFhRjGgAd5
เศร้า:WqhghYfoh7l0f2lWizemiMgzi1
หัด:Wqf8g4gLg-hEgPgng6f5f_ezgF
หลุม:Wqfffqg8gvhpjFivhxggfwh1ht
เข้มข้น:WqnrkUiEiKhjiRhPiRg2hZjtiY
ต่อต้าน:WqiZlmj2h5frihibiiguhkhliE
เครื่องหมาย:WqkYiWkZnElVjYmAkYlXichEip
ฟิลด์:WrjSjshOj_g1jNhdijipjLg5gH
กลยุทธ์:Wrkzmpibj9iki0fGiukxnNqmpK
ตอบโจทย์:WrimkvkykDgkk-i7mfjyl4l_kd
เก้าอี้:Wrj-hriRfUgUhEdjg1h6h4kPgv
ลิงก์:WrgthYgdiIjEiuhLiThGhVe9gm
ฉลาด:Wrk2m6kgmwdxisgOlKddh-h1hM
ทิศทาง:WrpElJkmnqkmjEkOmairjkmamy
ปลีก:WrhEgniGhcgLhSi_gGh7iFgXiw
มินิ:WrgCfsf6fqfffIgre8gof4fafv
ทั้งคู่:WriekTkTmPklh7hsmQioiJjEfl
ก่อตั้ง:Wrh3inpYndf7jFbBhhhugwi-fA
โอนเงิน:WrgIf7ghlwc6iUkkifkHlHjGif
ด้วยตนเอง:WrjfgKiyhfgFgbfajalokOkIiI
รัฐธรรมนูญ:Wrb4fyfyc8hOjFhtiBhrheiQjP
โปรตีน:WrnRkon_kzgWj_jhhSfQhHeug4
ทรัพย์สิน:Wrh5ftgcfhgThkfTiJi2iqh5hH
น้ําผึ้ง:WrkMjPlmj-jEnCi0ilhWihfHgq
กิโล:Wrm1i6j6kReDf6jsgNiuj9h3fO
สลับ:WrlAjIjYlcihfFmRiMkQnSiNj5
ยานยนต์:Wrl1i8iJiIhnitePg5hmhsfwfk
เฟร:WrhCg7gphDfNfBfTdufae7fGeT
ภพ:WskSlrjeiIjufaeWiNhwiujNgd
วิจารณ์:WsfjflfhhNg0jTlzkpgmi6eegz
เสรี:WskBjqjQjCfmh9f3ewixjdgbfq
ฮี:Wslzmbl0kmiGiVgVfffQgEhZfk
ผู้อ่าน:Wsjkj1kRg8jTi7j9l8hah4jBib
วิลล์:WsgTeIdhgwf1g2gDfthHgXfEfO
สแกน:Wsgcfyg6iPihhph9euecfOgTjU
เพื่อสุขภาพ:WsjKgfjIgZifj_etf2eqiiijjy
เหมือนเดิม:WsgNhWjLhMhwg3h7h-iojHgrgu
นักวิชาการ:Wsi2h5kbgVhylklQlqe2gchQhY
ลีลา:WsiqlMg_hLiqgXiQjsiViHh3ig
นันท์:WsgoigiThLhajngsiKgSfHf_gW
อะไรบ้าง:WsfhgEgjgwixg-hghAg3huheh2
มีประโยชน์:WskriwjnixhLj_h9lSgulPkdiZ
รื่น:WsgUhUgcgeg-jchBkch6icinhk
สะพาย:Wsi3h1hWivhvgghWhJgLgigCgl
เต้:WshBhehlg-ebfigve5e8fZgvfl
เเละ:Wsg5jKj8h5grizhWimhehShNf_
เข่า:Wsg6glfOfghBgCfceHfegtgCeb
ประจําเดือน:WsjZiWjEhtlhjTi_kKivjgjEiJ
โค้ง:WsithOhdi5g0gtjLhlhtiRgiiO
การใช้บริการ:Wsh4e6f3hqfUhMgqgwiIkIi_jX
สุภาพ:WtgbhPgyg4g2hwfwi4hch-g_g7
การต่อสู้:WtjXlbhWivkMiIhSi5gekXi3it
วันอังคาร:WtiKh_gMiLjaf_g3gzhEiLftgy
บุ๊ค:Wtieg9h7hkfJhJg1gOgBhLgXhD
สิงคโปร์:Wte6dxenhbajemchbti2iSiDfe
ตรงข้าม:Wtjan2ncjujZlBkZjdgrgYhVhI
ทีเดียว:WtfxhkhwgSeVgSeWhhjCi4inf2
แอบถ่าย:WtfshTevilh_f8gHhQf5eTgijB
ฝูง:WtjDimfLgoiehthFhbepfTiJgz
โค้ด:WthBhfhtjkhakpiDgUiYgNhYiS
▁comparison:Wte4fRf_fSjniFmOjfiUnKhJiC
พม่า:WtjWhLhygMe_i-icgPgXfcgKeI
มุก:WuhAhdgMfZgag2fGfqfPfHgUfd
ค้นพบ:WukfkxksjbilkmkBkZfrjLgwiw
มนุษย:Wui3iujMh9iRh6gpjGgIebihhM
เสมือน:WufsfTf8g7iCghhyhviEi1gUgv
บัญชา:WujNmPhdkzi3i7gyjsgxhKnuld
สีน้ําเงิน:Wuldhojljqh7hCjIfjggh_gNgx
ยกเว้น:WuiYiPkTkDhclDjRlu0jpgjmgn
เพิ่มความแข็งแรง:Wumtlmlhief4jsiljlgxi5hlhI
เวียง:Wue5gNc7gqdscafucad7fFbseW
ไหล่:WuhahAfwgmgGhAfNgVjij1hCfe
ขุด:WujpibiiisefiajhiLgfhGgFgr
ห่อ:WukPixjkiIhZjFiajshghVgzgh
ผู้ใช้งาน:Wuh5hBgag1jjfLhzhjePgFg5jX
ทําร้าย:WukUnifWiAnMjXiBo0iHiniyiy
การสื่อสาร:WumTj6i6qskTjdjvlUgyixiKjv
▁ขอบคุณมาก:WuhxgYipkIgFjikPkrgchqg2hL
อนุรักษ์:WuisfriMgqg3eggPe_ggh3fmjU
จราจร:WuqVibi1qVl3i9gYjQfOg7d4h7
หมึก:Wui5iFhOgffQgTfEe9eXeofFf3
เอ็กซ์:Wuh1kjk9iXgJhnf5hHinhlcedk
การประเมิน:WvewhEetfsjektqGoyj3l3kXlF
อะไหล่:WviGfwiWjIiFgvgfhFg8hKgUik
สุทธิ:WvhfhIijgSgjkAlijCgOgWiNiC
เที่ยง:WviFgBfajfiHgWiteleseYfRhZ
แข็งแกร่ง:Wvl7lFh0g8fYiyfzjtgCg4freG
เฉลิมพระเกียรติ:WvjqguhQh4gie9hShMhhh9i0jN
บกพร่อง:WviUjYlBjCjhlVj8lUl9k_jYig
เวอร์ชั่น:Wvi1h6mpkzjpixlakFlUlDkAi-
ปทุม:WvhtgmfwgFeVf_hdgVfEgNh9h7
ระหว่างวันที่:WvkdiQlph5nohwhukqpdjHqbiz
ไพ่:WvfPi6gkidfQhqgWgthMjRhdgk
แตะ:WvjejWh7izjriTikjPibh8ksjt
ี่ยน:Wvkzl4n0jXhbimjdjigSgXg0gD
ศัตรู:WvfljkhlgQg4ecfZe-gPj1j9j8
วิญญาณ:Wvqah4d8jAhucvdrf-auZceBda
มาเลเซีย:WvfVcoa_caayd4iJcRfzfQdVhn
วันพุธ:Wvg0feeGf3iAfOhXfcfZgdenhs
แต่งตั้ง:WvgihlichChOguhVipk_irlJkF
เป็นประโยชน์:WvjQivjUjUhjjojDlYgIlcizjJ
ญาณ:WwmPnCmSoMl1nTkhn2hFhmkDhf
แทรก:Wwm9kokelTf8fpiYhWkFj_j2kH
เรียว:WwiWmejNiBiNkDh4iUgShviLiA
เครื่องประดับ:WwfEfagsg6hLfrg2f1iPhuf7hD
ลื่น:WwmkjbidjzjEi_h_ipfTgue7gW
สมบัติ:WwiJlDixfpg-hoihi-iCkohufd
เป็นอย่างมาก:WwgXgTfxfAglgSgshJgGgwf9fj
ความมั่นคง:Wwk0k3hVgihEkbhYkBgvmFkCpf
อนุมัติ:Wwfqh2gKijgjk1iCk5nGkzmtlh
อุดตัน:WwmVizkAjqithuirikhmhciziZ
ไผ่:Wwjhgjiifzfsf8eyhnfnhJgVec
สีเหลือง:WwicgyiMg4jdhjjyimd3hAcDeX
เครื่องจักร:WwqgjFnMj4iHhGfSfngViOjTgg
รถตู้:Wxn7fWgyjufEfMe6e2hPgCiqgf
การให้บริการ:Wxg3fRevivfNiDf8f9hWjNi_jz
าภรณ์:Wxg1gnhAdyhahAhTh4hJg6hWh7
ความยาว:WxlVh4kxlzkThHkQhgjRi0iFjo
ชั่วคราว:WxhlgRf-ihpKiJlHkLkzlBg4kx
เทอร์:WxhmhIgBhShIftg9e8gMfmg-gz
สําหรับผู้ที่:WxiHiKjOh6htiAg6jbjahlj7hY
ปาร์ตี้:WyhjfGeTdzgMf7d8hLf7d-hNhU
พกพา:WymKhchfj0iCgqieiDhChyhfjH
▁แผนผังเว็บไซต์:Wyfqhcilj_iwiJfki9h_hsgZiF
ข้าพเจ้า:WyipiYhdiRiEhJizh5hthQhKhd
สินเชื่อ:Wyhpglg8h6fBkwh1iijEjriehv
หุ้ม:Wyivh2jKiNhQhwgMhOg-f5f9hC
ไม่จําเป็นต้อง:WyiRfUi-hRhNh8gyifl6j2hkgw
ลิ้น:WyhPjEihhgjZjDgxgUebeifbgA
แนวโน้ม:WynbnkgalbmylQqKotfPj9lep9
เพียบ:Wyh-h9hYg1hAhrfshxiShuhmfR
ตลอดกาล:Wyf6h8gnhbinfofPfKe6fXgYfR
ตั้งครรภ์:WyjYhYg9ezj2hliphSg4hTghib
ัณ:Wyk4p5qXl3jtmSi-nHhxfhiljZ
ที่ระลึก:Wzgde7fEgxjifvfufshvgjhjiC
บุรุษ:WziWifhzhJi5hKhhiRhKgofwe_
ร้องไห้:Wzd2clZigzpMjem0h9dkcffnhS
ฟาร์ม:WzlxiXkbl0emgcf3fIeJfIdBgQ
กล่าวถึง:Wzh4jNmbjKj8kojppdlhlFnki_
เสียดาย:Wzg4g4hBiYjheTi5i7hNihiXhz
เย็บ:WzhehQgTiQhdfzgogThXhmf_gb
น้ําท่วม:WzlwZPafevi8bDlIe6b9eacijR
โป้:WziVhcgwh4c6eGejf3fzfyf5gq
นครสวรรค์:W0eQZIbJcNd4d6ckdpgaeVg3dv
สระบุรี:W0gIckhVeQc6eFcHe0kqiokSgq
ชะตา:W0gshiaye6jzfEhThag8jNiJks
พอสมควร:W0iTf-ikepfxjgkPl-nGmcmPht
ชื้น:W0qIkmnfikkmi8j_jugqgbd8fm
ยืม:W0ftgFeJiBejhxgyiAkBkZhkgn
แง่:W0iUiQhXimhWjEiFk2g1jHgjfp
พระพุทธศาสนา:W0ikgagVe8hOf5lXixiqkei9j-
าราม:W0ihmZmwjiiXjciKhIfmf6g6gx
ปัสสาวะ:W0oDllnik0lolcnel3fNhOkmjd
ฮอต:W0jIjXeLgch_gkfpe6eFcwhLh8
ภาครัฐ:W0jPkdjthqgUjiiNjeh0iFk2iv
ซิ่ง:W0lkkPh6mMhshmgli7g9hfhVhU
ลพบุรี:W1focucNeRemdxeCfVgJeFgJiB
นิตยสาร:W1eehdiUdOhdgud4erfyesebfw
ประหลาด:W1i1jAhmhZkdiAkLkwemeye0gI
ยุติธรรม:W1e8i5fGgDirmbjKlrgNi8hAi-
หย่อน:W1hokmjxhfhFjXmmgnh3htfvhQ
กฤษ:W1d4iifHenfHgsgjhGfPemfJek
แขวน:W1itiVi7jshJgKigikjEkoghjd
ฟ้อง:W1hHjWgHiOk5lJi3n1hBiHgpjt
อ้อม:W1iLg_fwifiDhzi3gsfyfxg1h0
มากยิ่งขึ้น:W1h3hdhkgTffhek9h_ixj4ilio
สรรค์:W1gNe2hhe0eTfreOgFf-fRgWfW
อนามัย:W1kjhUj6dsj3mVdHfUeJhuiRlU
พอกหน้า:W1h1g0h-gCf_iDghiGiFj4iLiC
ภิเษก:W1fxinhfgmhCgMgfhHfrgjfzfX
▁บุคคลทั่วไป:W1e9fHfqe7hZf1hUh7eEejf0hq
ลดกระหน่ํา:W1gighgdgVgjfxhMf7iKichciT
ต้นทุน:W1jcfVgJf4gzhRi9f_gliaiFiA
เบิล:W1hfhnhljDfUhNghf_ggggfbfG
ทะลุ:W1jFh0gxjUgfhMivg6htg4g9h1
อุทยาน:W2i8flgcf2fBe7fahbgth8erjW
อุทยานแห่งชาติ:W2gPexfTgWftdze_fugnhdf4jQ
ครบรอบ:W2hMeciIiskxf1f1gUf1ccjyiH
ฟุตบอลโลก:W2c2c1dZcFZTbHehdXf5jkd4cb
เอื้อ:W2gNi8hGg5fwhjiyj7jNieiFhP
ละเมิด:W3gSgof6gUiuheiwg_g7e6fSid
อ้างอิง:W3g1h9iuhcjymPkIlpitiVhiiw
กรุ๊ป:W3g8iGf7fCiogqfYgmfjfRiCg0
▁ขอเชิญ:W3gHe8fBhqhWeUfQgSilgyhGh5
หนังสือพิมพ์:W3f-fzhSe4h0imf7fYjIiijChm
เสื้อยืด:W3iqefehf2g0eQftfnfqfjd1gs
นางเอก:W3hElnf0g_gIc_c1gYhYhVkkhx
▁นั่นคือ:W3eogEhcfnfDg9gnhFewf1ghej
ถาวร:W3g7iEgYg2hPgff_gDgkhdgjhe
ไปได้ที่จะ:W3jYmNo9lfh8kqlFkSkXjci3jx
เสริมสร้าง:W3igiHiiglfphEiriqgtiOgnh5
ฉะเชิงเทรา:W3iqcIepd7degheCighDfahqev
อาณาจักร:W3h9jThifefRhChXfZgGhYfUe7
ชํานาญ:W3inhjhmg-f-ing_ikh6iIkhjK
พ่าย:W3fPovj2k7iHivmokzfuh2iCgt
ปารีส:W3kaeMeZh4a7ZxeuaShDeogUgc
กระเบื้อง:W3iWgMighJgihEg2gkfvhsibf4
อํานวย:W4h-kZldjDh4jyjQkzi7h5iiiI
หลีกเลี่ยง:W4hJhEjthCj-i8hVjjsRqBkjkw
มหัศจรรย์:W4h0iAg5gihthNighVeff9eUfv
อ่าว:W4g5hffug3fCeSfleyfIfrc2gn
ขนมปัง:W4gjdOjOgsd8iGeUgrhahdd7fB
▁องศา:W4k0hqkHi8ioi-l6lEirjcjXh9
าร์ด:W5gzkGiPg9g5iRenf5gjgfeoe3
▁ตลอดจน:W5gkg4hqg-h8gBhGh0iwh1hdgb
ความสามารถในการ:W5nymEmxj5jBj7jPm6mTmSnolT
ศัพท์:W5gchmhhfKj3jVkHkPgIgNh2g2
ก่อให้เกิด:W5l8nHpllYmbk9i9pRhGini7hT
วัตถุประสงค์:W5jWiBipi4hfj5jAlHj6jhqDnU
แคปซูล:W5kwozkZjMg5kSiZiFjOmKihgE
โกรธ:W5itlCgbgPofkJimq7ffhskdji
ศุภ:W5fzgTigi5dcgThGhfiki4j6jw
อเมริกัน:W5fDjWjnd9eZgLfJhaesdidjbn
ไลฟ์:W5kAiRiSmlhdfrereEeUeiefh_
โปร่ง:W5jxf9hKj1fCg2h-fdiYhhgDg-
สูญ:W6hMg3gGhmhRf6jCfweefdeTgd
ท็อป:W6hmhRghgEfShfhAf3gigZizhQ
เคลียร์:W6jSlQk6jjkFnfjyk2kMi1msk7
กิตติ:W6e8hhgTgndGfoe_hUhxgFhxeB
พรุ่งนี้:W6hPgffhhpjRg4iLfZf6f1hJie
วิทย์:W6kqlfnJjcgulLiAiXeYg7e0fa
สังฆ:W6feeHi4gjgTgDhThajBg4iHgN
เบียร์:W6iJjRiHhbbVhmffchcUftYVY-
แสดงความเห็น:W6eSfleOgpi8h0ihjufGhMf3hZ
พะเยา:W7nBgWhOhacpd1gpgchKiCiBiX
ควบ:W7jDjdhlkHijiFjdiQhrjmi-jU
เเล้ว:W7fNhZhLh5hxhoijhPejeTfMgv
เหล้า:W7lpjoimhRhbkZixgQeZfPdJba
เช่นเดียวกัน:W7gbh0i6hIiQiZhYjAibjFhcg0
บริโภค:W7nrlJn0iTiIjMjYjghTkKjDiE
ลัน:W7fhgUhEhCh0iWgehZg7gPemgO
จุดเม็ดสี:W7gmglhAfqfZg3gfg2fXgFhQhW
ปัตตานี:W7gpcybQd8f7j1gyihlXgVkLkN
สัดส่วน:W7iUidjSfrhVgpk9hQkZlDjzjX
ลําโพง:W7hnfyh4l3f5fJiDf6hUffjAgo
โตโยต้า:W7lhh-hbjhdtf0fBdwiChShrhv
ประดิษฐ์:W7khl1qglZg_g7ikhPdygOfShl
แกรนด์:W7f4hHfHgbepergOctfOeMhzgR
หูฟัง:W7gbgzi6jWgShsiUf_gFgRhPjc
ท้าทาย:W8kSi1jghxeIgqiXkFlCmziTi2
วินิจฉัย:W8hijaixiKkvpBmsomknk9nTkD
ดอลลาร์:W8fUhwfhhHgMkKm_iAgQirh7gc
สแตนเลส:W8j-f-ihi_fff6eYebgkgzgngj
การันตี:W8fOgnf6g6frg5hKg9ggg_gnhk
ครบถ้วน:W8g_gWhVgFgMiehBhBiDhCiTh6
มังกร:W8g5g7fehAgHgEgwfof2gKhrg0
เรียกร้อง:W8h9gOffh_iFj1iZjjfQfbizj6
ประกันภัย:W8gigCdjfwgMgdf5gUfalOdRiz
เผชิญ:W8kFjUg3iakXh0g6j5hIisiPgu
เชื่อมโยง:W8jqioholQkmirjPkhgxjKgai0
ดอกเบี้ย:W8jUiUgihAgDjzmfjvlln-itiP
ประชาธิปไตย:W8hIirjqjhhHkZhTgYedhRe4g5
ปริญญาตรี:W8hkgCgEi9gWiQg8jIk2kYkwgh
มั่นคง:W9hniQglf2fZiWgPiYhYjZihjV
มะพร้าว:W9jXkFhuiqhhh6iDhLg7hLfHhI
ประถมศึกษา:W9gwfqhggvgbfxhLh1iOhuifhh
เซรั่ม:W9kFkilhkgiIhNgYfbfggWiSgk
▁หมู่ที่:W9hUevgOgahzgKgDgshJhbiNiJ
เซ่:W9jck8muknfxg2hRgAglhCh3fT
โตเกียว:W-gReQbFfHfWgqducHdTZ-fcha
แรงบันดาลใจ:W-jpifhnjBgrhdhLl4hFiHi0iJ
ผจญภัย:W-jRgIezhpfSeEgJfhfiiXeIg5
วันพฤหัสบดี:W-iAgNf1gwigeyhYgVgSgqgRhr
นิทรรศการ:W-mVfRlGjag_hlhPi2gFejhEeY
ประมูล:W-eJfjeQjwc_fNhzeNhJijh9ga
พากย์ไทย:W-hLhShJjSiKggh8gvgzgVgyiH
มอเตอร์ไซค์:W-jlghh2itfBgId6gPhkhQfegL
▁เพราะฉะนั้น:W-hWizkrhXfgiBjDlWjskOiSez
เพชรบูรณ์:W-hPbsdRcCb-dIcjeAfOdcjfgW
โคมไฟ:W-hRe-hJhxgcgLgne-fneQfIfZ
ราษฎร์:W-gfgJeEeShOhDfveye_e1gCgu
สวมใส่:W-j6hKi_jCjdhXhdhtjRjnivj2
มาตรการ:W-jIlvhMiBlJj_lNl0munJmsqd
กติกา:W-c-jhhBiehyiChejrpFlSjZiP
ถึงแม้:W-hUhkiaguhWg_hJjUjRh3hvhO
เจ๋ง:W-j1kGihiugqiYg-iNfFgcgQfy
บรรลุ:W-g4hUgdg8gjiIi8gyhbgYkNj6
หรูหรา:W-hlfFfZeWc1gWevg6kfjVi9er
แชมพู:W-gMhJiZgIhghZeXhEe5hXg7gk
▁ผมน้ําตาลเข้ม:W_fMfrfieZgIfRfIg9fjePgEgY
ผู:W_h9iyiwh7hahnibjDhggZixhs
ดินแดน:W_k4hGhIfeeQgPfXbtesfAhuhW
การบริหารจัดการ:W_jYhFgxgthQiEhairhajsk5mJ
กรุงเทพมหานคร:XAehgfeoeOgLhPehf9hegne-f3
พัดลม:XAoziRjhkYgwgYftiwiXhlfggX
ดังต่อไปนี้:XAeyfwhygjjXjBjLkRmokuj7ig
เกษม:XAhUh0h4gkjGhdfbi4hShmkbiQ
เซ็นเตอร์:XAjxgIgrhifrjfgFftiziHj6hO
แขนยาว:XAi4iGe5gzf4hEd5iKjDj9grfu
บันได:XAhjfifqiegrf5ipgPfTgmfaiK
สมดุล:XAkIh1kOfth-iTknkrk-n3lpkm
กระโดด:XAifgfe0gBeuevhFfGg-hlhFik
ง่ายดาย:XAksixoskWgmkEjWmrmqmUlGk5
ปอนด์:XAmeifh1fTZAhXo2jdgGi-fSfP
แม่ฮ่องสอน:XAmHfNjbf4c7fAfRejhrh-kHgQ
ลาซาด้า:XAeNg8hre4fShYePhOinkxeTdD
ฉัตร:XBeSgYf_fBeGgHdofpejeldodi
ลงประกาศฟรี:XBewebfKfmeaeWfee0gLgKecfU
ไมล์:XBkzh5gYmOipifiFevgUfzfZgy
จดจํา:XBjmgqkvjPk4ivjCjOkTj6ommG
วิกฤต:XBgdcXbjeujxhkg9gkgJfufnfb
อสังหาริมทรัพย์:XBe1e_dGcydweCe_eigGhBfzg9
ศรัทธา:XChqeIhBgyccjMhklvhBiPh4f_
กล้องวงจรปิด:XCbrdDcWhYcbdFdPa_dzfsdoja
ลิ่มเลือดอุดตัน:XCjTh5hzicgSgPg2gMgThVinhV
คาเฟ่:XCfLeefWgGd_e0cTgbiOg3e3eg
หยด:XClokmkii-j0hHjXjykCkfi3j_
แฟนคลับ:XCfngkddfYfVdJb9gefidhiDhH
ไอดอล:XDfSile9eecXegcVdLiLhZiuhl
สถาปัตยกรรม:XDg5fcj9hncscqdVgnemgMhshq
เชื่อมั่น:XDhVglgvgjfCloj6kyhIjnjqkz
รามอินทรา:XDdrhQc9f_dTiJcfftgCgJg1ff
คมนาคม:XDsjkOi4qchxfNfYhPgLiihPhl
ยืดหยุ่น:XDpQkGluj4glifjDkok9nLhNi3
สวัสดิการ:XDgnfZhFhEhJlAgNi4lvowlfjf
เฮ้าส์:XDg_hVgthKfFfudifQgNgjh1hw
▁บันทึกการเข้า:XDf3inliiUiNmTi-ram_k3nSjD
ดึงดูด:XDlll3gijvg9hShSkZh9iohHh7
มหาสารคาม:XEjZgfjKf3hXgzfnhhfrgKjWf5
ผสมผสาน:XEjhg9hVgTimfUkjhdhTl_gvh3
บางกอก:XEfIfhf_fQfCghgIfugKfggBhr
หนองคาย:XEhPehfadhcmb5dWeRffgAgEby
เมื่อไหร่:XEfMgYfphUkVgrhDgDgTfAhqhl
▁รวมไปถึง:XEhfiCmeiKicfsfgkSl2lkkZgg
พระนครศรีอยุธยา:XFfHcmfPaKcWaIcrdpgDheg3jY
ลําพูน:XFm_gbjwk7geerlEfJfJiNh5hZ
ที่แท้จริง:XFiSiJiDh1hAnrkSlah4iqhGgB
มรดก:XFeUfRgohrgFgYhMfJjZjWhmfu
โรจน์:XFfki3d_gMhIgNfJe6f7f-fHeG
▁judgment:XFfcipgZexldnxnBrgl9p7qek0
ดั้งเดิม:XFhaiAmci8ecgaiJh0kPiZh5fF
ซิลิโคน:XFh0hbjqkEfuhOfHggigiSgBh0
คอลัมน์:XFkKlWmjjsoTm5jpmSjxiUlyi-
คําถามที่พบบ่อย:XFd1eYiVhHfrikjHiSjajchNjT
สีเทา:XFjni9lXk6hQgEiygMgMh1fzdi
ไอโฟน:XFgThof4jQgagngjf5gmgrejfp
ชุมพร:XGj2h5gFgNfDhEfRfYhkeUkeho
ศตวรรษ:XGhZeOfTgNj9eTfIdAdUdtgMfx
ดัดแปลง:XGlPjHqIlCfgdSnni4k3mSilld
ระเบียง:XGgveGeWfxdBeWdNgik1i5hSeU
▁วิเคราะห์บอล:XGgzhggKhRh7hviIjsf9iwi8jI
สกลนคร:XHf2eDe3gOfTfvePdtgpfPgzf2
มารดา:XHjcgShPgihSjOgXjOjriPjti2
ฟังก์ชั่น:XHkSjwkqmwklihkNi8iwjEjNkV
คํานวณ:XHgIhthqiRj_l_ugmrixlsjSll
ปีศาจ:XHgTi3dlf9dkeFhFfaebfbeqfS
เจรจา:XHhGiff7l0h7kRhimxktmyntjy
หาวิทยาลัยราชภัฏ:XHgCh5gJfxgNgUe7ggfggRgpft
เภสัช:XHmZu_oxk9oUorg8jgguo2mIh9
แอพพลิเคชั่น:XHjwjfkLlZjui3i2i4i6kcjUmP
ไม่ว่าจะเป็น:XHgXiWiRh9gcgwgqiQi2iuhKgi
คาดหวัง:XHhdfYckfvhsgli6h_iFhnlQlw
โบนัส:XHffi5fyiNemgTjyhmhljMeTgb
รถบรรทุก:XIqPfagCkXfrcxeNeJhFiJfdfT
ชี้แจง:XIg6iml4i1hJpOmcqpmJktiojL
เขื่อน:XIoagejHkPg8fHjMf4cXhMg5jk
เปรี้ยว:XIiAlAi1hFetgEfqh7dtgff8iD
โหวต:XIghg2ggihedi8irkUlSk5jLfr
หลั่ง:XImHn_k0j5jflRkSj3gIgoj3hW
dynamic:XIqglmmSmniOjwh8k3h4kAjdjh
ซึ้ง:XJkajnjUkxh1kEjymRewg-hFdJ
ฉุกเฉิน:XJjWhefYhTpgmIfmmnlVmUnxns
สม่ําเสมอ:XJiLiAiEgXijinjGibgEhjhPkK
อนิเมะ:XJgDgqiCiqgmfTfUh5gjfSgOg1
มพ์:XJkIh3lwhoiSkojvlNhJjKlRjX
ุ้น:XJjqnbpkkMjAkAjrh7hShJkRi-
ร้อยเอ็ด:XJhJkWgXecdOjVergigSf9kBeb
ทฤษฎี:XJpzp1nxoIpwr9qyuUkylGl0nb
ความทรงจํา:XJjXevgZgdmaf9gmhqhOhajbhy
อิสลาม:XJfjgjiAegcNgyjlf9k9kXfGjN
อุปสรรค:XJh2fng3gNhdgMhCjCmMkykPiQ
ไปรษณีย์:XJlKiOhSmNezdPe2flfzgocxd9
ธนบุรี:XJhlh5hhiThPhGfRgCj2iVjQhh
สตูล:XKgqhbgIj5dMgTedgfhPhOgMf6
ปรารถนา:XKh0gidMfxhyfpfEhvf0gWj7jS
ฟื้น:XKhmj_hjigiHkxjQhydNg5g-hl
วัตถุดิบ:XKjtiLkmfxjXj_fIjch4iZjfiZ
หัวเราะ:XKffifgje_hThNiSlOcHfMcXfc
เหยื่อ:XKfukZc-infChAfuiDgYgUhJj1
ปุ๋ย:XKlbiTkRgOgBhng1iDfvkNgphF
สวีท:XKiojPlBlHfHhBgvhjjqiBjagw
เยอรมนี:XKgGiaiWfydegQeufzekf8eybE
ฅ:X9hxkHj5iFfzivhkiegQe0g9fF
ฃ:YGhoi5jQiFgjhhiShBgZgFhGhA
ๅ:Zohvk1kDifhwi-ihjLgZgyhxh6
๏:Z3hojQjVh_hJiWh0htgofpgygV
ฦ:cQjPmcl_i3hqj-jciKgBfUh8iO
฽:c9iVj9ksh8g4ijhwghfhffgVgR
฾:c9iZj_kyiAhAizh1g0fzfugigZ
๚:c9jGk7mQh1g-kNh7ihhRgkhYgb
▁ทบทวน:VIhchGlOkPZUivjAqQsSt3orgi
▁therapy:VIhDhneUgyjbjkiHgmhOiLnro4
▁ศ:VIfAgAhUhVhJgUfpgFgufEg9gF
▁duration:VIhfeXg-hgiPfWihhBkSiek5i5
▁strategies:VIiEh-gRg0fNeYcshWjWk3nlmE
▁฿:VIePgqeyfcfGfiiTfGerfNeHfn
▁clinical:VIgehehxhTkaowiijOhUiTmwiJ
▁healthcare:VIgFgLfPcmhloSeEdydzi7l9j4
▁ฟรี:VIfQetfCf0eXfOfVd4gPgCfRfY
▁cells:VIkijXjWmHgvh6g1g6gZftjnf8
▁แห่ง:VIgEf4hOgDf8ghgZhBhfgghAgS
▁choices:VIetchfTd0dBfkechdowqOkzgm
▁บอล:VIivglhpgneShohmg3hVhqhsg8
▁dynamics:VIl1jJiejPhShjibjsfUhmgPg1
▁channels:VIiadzhxmyfGfTf1fciogih8jk
▁priority:VIfMfqdYeog2gvfJgglbkppplI
▁preferred:VIeaeRc9d7egdnfdfrlYkulAih
▁prevention:VIecd4eseJfKf4fkeXgmhNislJ
▁sequence:VIfLfsg1i3jigYgegLhpgYiNit
▁laboratory:VIibf3i8gWgyiUhRgDeFfYeKfs
▁risks:VIhZhaewfJhChCgzjQhin0fsi-
▁criteria:VIcceZbeb5fmiShAiCp9lklfgp
▁นี้:VIeHfShDgWemevfUfMfFecfYeN
▁clearance:VIf4cvgOgUe9hghSe0j5hWhfhp
▁ไทย:VIf5gNg1fmgxg8gTgWgXfRguhA
▁ออนไลน์:VIendhc8eke0d9emehfZgZeTfb
▁alternatives:VIgPcviGfUd8fBhuiFqxvuixir
▁อัพเดทล่าสุด:VIema9cJdHaubneJasfPfbcMeR
▁ตอบ:VIhYkTnEnLfIj_kHoTmRmPlFid
▁timing:VIfldtdKgdlwfSgehPhRgdk5ln
▁binding:VIhTkchOjohAh2h9jehtjNfzhV
▁รหัสสินค้า:VIdQc7e_fGeke2d1bKeDdic5ea
▁pharma:VIjys_nWhRibntfci6gnnol3kh
▁เข้าชม:VIfTd2dxfAfceyfPfNeme2esf2
▁diagnosis:VIcWe0c6fMh-i3jzite1ggi_if
▁ผู้ผลิต:VIg8eRi2fhdbdlfmeweHcqeggj
▁แสดงราคา:VIfefnglgcffgXhggxhKhNgkgn
▁หัวข้อ:VIeYeZfQfmiVhsgqiQdeb4gfg-
▁objectives:VIgZfuiIfsbyhugli_m5kqsynU
▁personalized:VIeqckdNd-cxb2dceLgwf8hBg6
▁ผู้เขียน:VId8eZdydlf5fCf-fXd5djeDe-
▁outcomes:VIeVhDewfAhrjgk6kffUikizjQ
▁ขายส่ง:VIgsgYgqifeIffipgfg_h8gpfr
▁measurement:VIhgeZfJfkhwgdq-gEcVdofUlc
▁cellular:VIkhj8jDoefTgZgHhmjljCkrhR
▁reactions:VIidm5jxjDlphEi5nydohzdXgK
▁ดร:VIf-fDhrgGgSiFgcg2eNfXjBg8
▁เดิมพันฟรี:VIgZeyelgldVgKhGhNhvjahIgi
▁evaluate:VIfid0haeJfSiYmvmylgm9kJg9
▁findings:VIgGhZg_eXhhmXl9mjeHg3jHkR
▁gradient:VIhGerkIhee2emlQiohPiTgSfT
▁เมื่อวันที่:VIebegfWgRiHeOfIdtdNbUe6fD
▁เครดิต:VIfGgvfifyf6jCh7iihUgngDfc
▁สีดํา:VIhmd6hXejg0gdffhLfBg-hHe5
▁targeted:VIgaf6elgHeVfoexf3kPiFpPnh
▁ลงทะเบียนฟรี:VIeKdefxfybwetepfahxhXgafy
▁diffusion:VIjzgvf2j4fsfLgRflfegyd3gt
▁เช็คอิน:VIfAdbeCe2d4fBfAfbiShVhqft
▁activation:VIkKjsjZpKeweidIiwkViygMh7
▁เช็คเอาต์:VIgLege9e5fAhOg0hOigh5iMgq
▁ทดลองใช้ฟรี:VIfqdKgVf-d3gLg_gphbi8gvgF
▁biological:VIgihpjSh5gxf3c2fMd1fWcOcP
▁ผลิตภัณฑ์:VIgIgUlFgFfWfofUdadIdodpgs
▁ส่งเงินบาทไทย:VIhGg1g6lJcGgnkmjTioitkCgH
▁restrictions:VIf7fZe4eOf-f1fxgaqTkrirh3
▁membrane:VIm9hkjwibgCeMfbfXfMe0gdex
▁sufficient:VIhLgGh3eBfZkShUlsmrljl9in
▁timeline:VIesc4d7gillgPd8fKhrfhitik
▁กล่าวว่า:VIdleAnMhFZbkLg9qxq-ozrKgb
▁คาสิโนออนไลน์:VIeNgdfXf5ecfnfGf1f0g4ggft
▁เงินฟรี:VIfQe5e2gjcMgdgAgzixjPhZfk
▁มม:VIhFfpiGglfwgJhNglhOgah-gu
▁preferences:VIhRfoiJfTeWgshYkwpbqCq1ls
▁ประเทศไทย:VIdMfbefdSgafufvewgRehfrge
▁passive:VIjIgKebiZg9bEd4fjg5f1d4hd
▁คุ้มค่าที่สุดอันดับ:VIe-dRdOdbdEfmgyg0jNkSi9ge
▁รีวิวอันดับที่:VIdaeNfaezf6hDhDiChjhvipgz
▁interventions:VIffg0gIgpfCf9f4j1kDkWlXkd
▁สล็อต:VIeAeKdngSeXc3fBcOfQeRd7fB
▁ความคิดเห็น:VIbAd_aHediahFididcneUdihO
▁recommendation:VIeEd0e3fkefhLgciKlNm3kbjB
▁พล:VIgwgSe0hMd6gWcyg7gSfOgpg-
▁ชม:VIf5elelhXg7eifqfifRfNfwgo
▁โรงงาน:VIhodpgwfoeof3eHgGfsf1gJf1
▁แทงบอลออนไลน์:VIe0e_d1exevd0fcf8gQh9flg4
▁เชียงใหม่:VIgschgIhUdLgAfhfyhJhFh5dk
▁ลงประกาศเมื่อ:VIa5Z5ZydocObHdvbaf_eSdpd9
▁แทงบอล:VIgWfMeCf3dheMgrffgkh3gPh0
▁รวมผลิตภัณฑ์สําหรับ:VIaudqejcvhccffxbFb_bLalhW
▁ที่ผ่านมา:VIfTeOfefhhEe2fwgSf0ecgafy
▁activate:VIiUgxfomFeecca_d2gLfkcvgs
▁optimize:VIiOgEhzgCa7f8gvjRoQoyoukn
▁dosage:VIhihrhqfLd1fthLg0i0knjKhU
▁observations:VIgxeFfDeMl6irkulmgNgxelkv
▁calculate:VIdXcXcbeYf5hqq-iEeqiPfkjK
▁medications:VIhorLkVfinRpYgjjlgBm7ncma
▁อังกฤษ:VIhVhDi3e5eSf4hmfEeGeRczeS
▁mechanisms:VIkoigimkyjYgNgnkLgBgSggjK
▁ครับ:VIfBgWhtiPgigQhZgrgCfvgKhP
▁หมวดหมู่:VIdRd0dndziHgKeYe1ibhpfvfK
▁ไซส์:VIe9cwfAdweIe9gHewhThGf-eq
▁ล่าสุด:VIgAfaf_exfQfLgEg3g8f_gjf5
▁ฟุตบอล:VIgTfegxfmfEfzgSgRfegMgMfj
▁ลีก:VIfOe2fbglgziLg1hVgDhMgsgM
▁ประจําปี:VIgEegfde7gNfSftgBg9eYhehU
▁กรุงเทพฯ:VIc7fAdHd9eqgVdsfijCfDhafj
▁adjustment:VIgGfSiOfmgDfcnriekelej1ox
▁ผู้จัดจําหน่ายจากประเทศจีน:VIZWX-eAbeWNY0dXbPdYaucXbZ
▁คาสิโน:VIc-fLdSfXd4ftd_eieufIeZea
▁ตอบกลับ:VIgviwlXmecniBjHm3l4mHj5gn
▁รีสอร์ท:VIcfchbIb0dkfceLd-fPfZesf1
▁อื่นๆ:VIfQedfxeQf2f0fsf8ghgEfNfN
▁therapeutic:VIghi3gcfNgxj4hQflgBhnptlw
▁อ่านเรื่องเต็ม:VIdrgyeCmcUZcmX3gHp8p9kabM
▁conclusions:VIeEiGjXf-gXqbpIu4kKnsm1j8
▁ฝาก:VIeLePdSf8d5fHg8gEhqhrhPhK
▁กรัม:VIf5guiDfdfZfyhWgNfYfufyeT
▁บาคาร่า:VIfGgLeugFeae_gAfIe_gRfjfy
▁ใหม่:VIgCfOiogtdTelfmd_ghhzg9fx
▁โรงงานจากประเทศจีน:VIe9cKgKejb2did7d1eFd2evdX
▁แบรนด์ชั้นนําจากประเทศจีน:VIdhcWeHdBbCdXdHc5eQeOetb8
▁ราย:VIfVgce5fghLhOhXhHgYgJhWha
▁ทั้งหมด:VId1eIfee2fMfteleigbfOfffD
▁ซิตี้:VIfyfcegfac_hFeUfigBfie2c2
▁สีขาว:VIfsakg8dAdxihdkeQgmg_hWfH
▁มหาชน:VIgwfMe-d4dNetdPgIgdhdjxjj
▁รหัส:VIdQd8cPg-fzf6f1bkfPdxcpfk
▁คืน:VIfleQeqgpgGe8hCfJfifJeKe6
▁ห้องนอน:VIeDd_efflfyfBhBeAfYeyiXhg
▁แจก:VIeye2ebgzezevfhfMgsgWfCd7
▁กล่อง:VIgVfJfogjfHfafogOfmgLemfD
▁ส่งฟรี:VIfkeweif1e9eyfAdwf5fHeQfK
▁adverse:VIeug3fadohyfWgcjDfkiUfJfU
▁comparing:VIcIcjcxdbihgnlji6h2nShciX
▁ซัพพลายเออร์:VIerchhEfCcadgePe5hcfngJed
▁พนัน:VIfygWfdgoebgkhoiWiZkahchP
▁จากโรงแรม:VIeneRewf-ewg0f6g3h5gkhKfv
▁อันดับ:VIeRfZeudshihQh1g9hqhriziU
▁จีน:VIhwgWlGhrcHhJgxhSf6dmgOeO
▁กรุงเทพ:VIdbfidcfOf6fid8d1fsenffgS
▁absorption:VIiYjWkxf8e8fRijhtgnfpe8ev
▁ในปี:VIfVf9jkhagtfJfBfEgreAhceu
▁accountability:VIgTeigqgdfnk1jNmNiIi7h-jj
▁threshold:VIgVeEekffgDgmlQg1mFiQk6jI
▁คะแนน:VIe9gff9gpgej3lGjTiRhwilg_
▁สด:VIg8frf9h9f-fxfneneJdserf5
▁ของเรา:VIf5fGhcfmfggAfOhKj6iJjxhJ
▁uncertainty:VIgSbcd9bfe2iYlhkSd2jJg8jS
▁เปิดเผยว่า:VIcad1gwfmariSg3k-ikhdj6gI
▁synthesis:VIi4gjoPjifIepi8fsdZeUe6gT
▁เราเป็นผู้เชี่ยวชาญ:VIeLd7erd-ehg3ftiTh7hkj4hi
▁ที่มีคุณภาพสูงในราคาต่ํา:VIfBc0eieYb_eTfVfKh0idhGek
▁ถูกหนึ่งใน:VIeghce5e2irgzh2jilWjAj7hQ
▁ชนะ:VIhEktigg7fllulrmsgMjJmhiw
▁enzyme:VIrSly1Ylkf9k9jHlVe9iCf5br
▁ห้องพัก:VIesdce0f3dHg0gTfPjtiVkPg4
▁eligibility:VIgHeEfNemgmhHgVjStypulyiS
▁สิ:VIeniahrhMf1f2fnf_fZf7f-fk
▁ลดกระหน่ํา:VIf3eKgaehe-f4gEhlkYj0jgh9
▁ช่อง:VIhOfEgsi6gTgjgcgXifg9hRhR
▁นั้น:VIeSgQg2f4fRfhgDgefugQfxep
▁ไปยัง:VIhOfJfmiNflf1ghgNiKhJiFh4
▁เที่ยวบิน:VIjbfXfih6e1hxh9iXiMg7ikhl
▁ในวันที่:VIfxeWfQgsiUfVedgLhRechefX
▁โน:VIezgGgvf3frg6gKfhgpfHfteR
▁เปิดอ่าน:VIf7fLdsgahtfvgneXeIemdxgv
▁ซับไทย:VIdPezf6gyejd6hugcgugSgPgt
▁ประมาณ:VIeHfmgOefgNgyktiQibi5i9il
▁คัน:VIfvgLfcg2f7gbd-fyemdYejeD
▁พร้อมส่ง:VIhuexhniseJfngbf0iHi0iQhL
▁เท่านั้น:VIgqgckLjfcigTh6i7pckejgfO
▁เดอะ:VIeKgAfTfMgQfWebe9efdqe7eW
▁reversible:VIfze5e4fjeRc9fhfMe7hPcXdn
▁ให้เช่า:VIcuXoZJcFeEeaeCbxe-fKeigS
▁ทางเข้า:VIgufSfmjEgaeYflf0g9gpgBgk
▁ทํานายฝัน:VIdzcwcjfCf8ethUfKfNfKg3h8
▁๏:VIfWgRghgPgDgcgegzgGfJgEfi
▁differential:VIfUfehWf1fwhNjjgdgriVgogL
▁pathways:VIlSfahdnZd-cxcygVg9itfvh_
▁exclusion:VIfzeVj0f0cTjsgkk12AsSmMfn
▁อิตาลี:VIdTc6dMcgeyd_fUcTdmcScYcj
▁ชลบุรี:VIigZ_bRficmeldcegfYdJhDhK
▁อัตรา:VIfvgUf9fCgegai3hvjRjCikh-
▁ไร่:VIjehKhvh0evg_fUhqffgxg8fl
▁วินาที:VIendNbveMlJese_eRdwcecBe4
▁ผู้เข้าชมทั้งหมด:VIbUYjYnY5eLZxdcbYZTZ4bDdU
▁indications:VIhOiwj_iCkglRjcmumTmamcl7
▁ลงประกาศฟรี:VIcibhdVcNb7cRd0dUeYeieBeO
▁มือถือ:VIgiiVgDkLhCeggUh2h2h9hUix
▁ดังนี้:VIdBfkhme8hFiThbkMk1kHlRhn
▁รายละเอียดสินค้า:VIekdBlxgmfBjyibkPpQphmhi6
▁ฝรั่งเศส:VIePZkgAbfbvXtczaSe3bNb3ct
▁ค่ะ:VIdie2f3fUgBgPhMf3f6ffffgj
▁affinity:VIfvguhKfYhievgTmUjqk_iohK
▁เพิ่มเติม:VIhge9j3f-e2iIihjxnOmAj-hA
▁ลิเวอร์พูล:VIfOfxdWedbIhQc6aXesiOeWc8
▁ห้องน้ํา:VIe9b9dxc0d4fNfQe8gAf7iufj
▁ของแท้:VIeAedivfibWiwgHfShKhDf-ev
▁ภูเก็ต:VIe2Zfa7c6YfeEcpbae2cIhfgg
▁เงิน:VIeifndmfcf1hriGg9hYhif7hF
▁แทง:VIgkgzfKgkgkgShKgdgEg2hsii
▁ราคาพิเศษ:VIe-eFghf1dwfjgjfkkgknhbgo
▁ลิตร:VIjeePhjedcZe9gxdBh-hqhwfA
▁เว็บไซต์:VIeselfwfjfPgIeYgUgZgUf0gJ
▁neural:VIfHjbiKkFi_hVhahBbYc2i5kd
▁กทม:VIbAb2aHbGevfjdHcIeMbbdHeo
▁สั่งซื้อ:VIepe5gBgYfBf7f5fgg0hOhkhk
▁แมนเชสเตอร์:VIc_eKeDctbIf4eMdraMaPbmbu
▁signaling:VIkCjUkgtdh4hIjclIhXhjh-ju
▁ส่วนลด:VIfLgegHf-eigDhmgJinjCg-hF
▁ประตู:VIe6d4fQjaemfygdfyhghEgAgG
▁หน้าหลัก:VIczd0dnekgQf1eZeef-fJfef1
▁จากประเทศจีนต้องไปหาราคาถูก:VIeRbhdWeKbYdVgZeriGhggmeC
▁ราคาที่ต่ํา:VIeyeEflfueTfYjAgdjYhzhBgV
▁แต่ผู้ผลิตชั้นนํา:VIeweegkd4dAereofsgFgLg-eF
▁เพียงแค่หาผลิตภัณฑ์ที่มีคุณภาพสูงใน:VIeUcuerdZczeDeTeRhDgvgcfA
▁ผลิตจากโรงงานคุณยังสามารถความคิดเห็นเกี่ยวกับสิ่งที่คุณต้องการเริ่มต้นการออมและการสํารวจ:VId5azerd9bzc6d2ezfbgfhGfR
▁เกี่ยวกับ:VIfogrj-hyhBgzhtj9iAh2iGg6
▁ตอบคุณในเร็วที่สุด:VIc9eXccgve5clf0gBeuelegfs
▁คําสั่งซื้อ:VIfIgahyhne4g9gEhthwhIkCit
▁ที่อยู่:VIfdbue3hpekhCc9ePjDhDhEjM
▁เขียนโดย:VIbIcEbAcMhmc1f7c_bUZ9bJdf
▁พรีเมียร์ลีก:VIgZfVg5fifJf0hDfTd7f3eHfQ
▁สหรัฐอเมริกา:VIdze0fQb1fieeeHdRfJc8fFeK
▁คืออะไร:VIfVgajEhhf2egiLgxgQhMiafH
▁มาดริด:VIbBcxbhcKYYdccHa4cTc8cha5
▁หวย:VId9gCeUgDexfwg1ftffgkfKgT
▁บา:VIfuh1hafzfAf-ftfYfcgcdQdk
▁สมุทรปราการ:VIejaWZmbebaecayfff4e2hlfI
▁สภ:VIgTcGejhzepdXb7gigZfnlzmU
▁รพ:VIftjXh2exjRqHfbiSkAmqsKk9
▁ฟุต:VIc3bzchbkcKfJfzengQfRemdt
▁ดาวน์โหลด:VIe4fcfwh5f9gpiKe0e5gDeUg1
▁ยี่ห้อ:VIfXfHhKggftfjgGe8fvgogJgZ
▁ท่องเที่ยว:VIhddifUfbeifzfvflgLgIgIgb
▁ญี่ปุ่น:VIerdWewbFcIbicpaWdpYWcxa7
▁ถอน:VIdph2hFgmcikticimlllgi4hu
▁นาฬิกา:VIfYfKgMh2jzfNgtf6f-fhfohf
▁โรงแรมอันดับ:VIeWese5d7eyg6ggggkwkjkghK
▁ล้าง:VIfcdOgaeifHhXhtfggBfNgngj
▁หมวด:VIe9fofpgEhfg2fngvhCf9hEgT
▁ลบ:VIfVfairhWcLiTirhemikejNhH
▁ร่า:VIeXkghQgldQhPe6hIh6iWf6ev
▁เชียงราย:VIfYeec-fdcjfOfCfThAgyh2gD
▁เว็บพนันบอล:VIeHeWd1fIdre7fme9fngoe3fd
▁วิเคราะห์:VIgxhuhShShNjqkYlQhAh-hoig
▁สเปน:VIctbpewcUZOcZepcPc6cDbSaA
▁อ่านต่อ:VIiBhVhKgbgvgZgXhkiUirh_gw
▁แอนด์:VIe7fTgefUfLfdfOf9gffxftfy
▁เนื้อเพลง:VIeDa-ebc6fDgQhKfig-e4f-e9
▁คุณสมบัติ:VIlmhqmki3gWiti9orsGq6nUjQ
▁ห้างหุ้นส่วนจํากัด:VIdXbvelc4cne6ddgfj1j3hIeY
▁หมู่:VIhPeGe0fqhZgVf4hrhwhMimih
▁สต๊อก:VIhNcPfndugHgTdje3frf4glfX
▁นนทบุรี:VIdrZ4bLa1c0eacDdTfnd9h6h3
▁ส่งไว:VIiYg8hDjGg4hZgIhPhIhDiEhR
▁ระหว่างวันที่:VIgRbseXeKjBdzeOfTiHdDiMfo
▁เว็บแทงบอล:VIfWe4eXf4e9fOgWfWgFgnfehD
▁ไม่ใช่:VIgGgnhvhAf7hWg8hMiDg9gjfi
▁ราคาถูกที่สุด:VIg2fMglfYcKgeiziwnjn9mQhQ
▁เสมอ:VIcdcThZfbh2i5nunukrp0kcg2
▁ป้ายกํากับ:VIfjf3eDfridgNgogahNgefvgX
▁ตัวอย่าง:VIgCgAi7iDkWk8kunAmLk7jRj3
▁เปิดดู:VIf8fJfZiEhBgsf8fggTgZf8g-
▁reasoning:VIhRi0h5fLiPr6k_xGfFhYh2g_
▁แฟชั่น:VIfxfmfieKecddeSevgNfQeFe-
▁กก:VIjAgKhofqbre0h7gkjAhHhrd6
▁พบ:VIe1gBe1fZh5hrgmh7ezfufdhL
▁แพ้:VIfQiekLi_h2mknZpgjtmDmUhF
▁พนันบอลออนไลน์:VIeMdwdNedeAeLfXesf4g6fKfj
▁ประกอบด้วย:VIhniGpNi4hCjKhSmWpin7qIjo
▁ฉบับที่:VIc-eKfSeWgSeyfwfOhGfGgigZ
▁รีวิวแสดงราคา:VIc0ddesfkemhZjDhMf7gFfNfE
▁อัพเดท:VIf6fPf8gMgHgshpf9f4hQgZiO
▁๓:VIfkevgdgHfQgmgIh0hHfzhNfS
▁ยุโรป:VIlUfepagVacfNeQc2gpdjg3d1
▁ได้ทันที:VIfJh9jFhnkpk5gKoEkwk2lyhp
▁ตําแหน่ง:VIgXffgXfmhsgHgcgThRgPhviG
▁สุขภาพ:VIgdgeggeCjKiifbemddfrgFhY
▁ที่มา:VIe_gWgvfmh-jIhgiHezfXePfg
▁กีฬา:VIe2fvfYe8dnf-fOfCeVfPfOe2
▁กระทู้:VIcjdFcvfNhphLgghAcUbVgDgR
▁เว็บแทงบอลออนไลน์:VIewezeOfqe3ekfif5hIidf_gt
▁สมัครงาน:VIcYdgcxf9i-dvggdTeEemeIja
▁molecules:VIkhjNjwiCitiOhXiIeCgmgrfn
▁stimulate:VIhigpeYhnfZend3hhfUdvfKf7
▁กล่าว:VIeAf9g7g1ePiyhamIimhNhsfC
▁efficacy:VIjBmDl4gUfRkXjcmKf5jzndnR
▁พากย์ไทย:VIfffQgHidfkfFgpfYhQgJhOh-
▁ธุรกิจ:VIgAfVf4fRejheeJflg6hvg2fy
▁ฟฝ:VIfDdvd9dxeqdNfAezfRfhfLe8
▁รูปภาพ:VIdUcoebeUeCeBd4eUfueifUep
▁๔:VIhlfodHe6d1f4f4fegqfNgjfG
▁เก็บเงินปลายทาง:VIiodIi-jLZ9iKj-kGl8nXoTig
▁clues:VIcydqdJgTfuguhojCe4d5d9fi
▁จํานวนสั่งขั้นต่ํา:VIezc0esfPbweshCgUn7iln7it
▁เราขอแนะนํา:VIkTgjrbmRiEoRhMv-3P5T16pw
▁ต้องการขาย:VIf1eSf_hcdmgreGfihSgagkdy
▁เปิดตัว:VId7dHgFiUdocwdebceOe0fvf9
▁หมายถึง:VIfdhIljjWj4h6onlRi6ixlwgz
▁ภาษาไทย:VIdCeOfucyfjfTgVhEgbfcf-ge
▁ดูเพิ่มเติม:VIfde1fKf0glgqgZf8g2hsfNgP
▁กิจกรรมที่น่าสนใจใกล้:VIj8UUpheCbqiRa71V_z9Q0xoV
▁สีฟ้า:VIg6fSfRgjhVgWgJglgWgne_eZ
▁จําหน่าย:VIfOelhFiRddgSeZeFf1hNe1gO
▁นพ:VIdTd8d0fHgGkOfjgRf2fUk0h9
▁kinetic:VImLjOjhjweXgsebhbfEglf6eI
▁ขอนแก่น:VIdpdfdOeNcbf_aud-dRZheaa6
▁รองเท้า:VIfLdPeadpgGgkezf9ete7fEe9
▁สล็อตออนไลน์:VId_csc8fZdmcTd7cNftfdeFeO
▁ดูหนัง:VIfIeJeGfifcfWfFfTfwf6fxf7
▁ลงโฆษณาฟรี:VIdBcBeKeOb7crdwbTfpfvc5eA
▁ดูอัลบั้ม:VIfXeIe9gUhNfjfperfsgDgGge
▁ย้อนหลัง:VIe_eYf9gpjLhEhsh8hOhIhShv
▁พัทยา:VIePcYWGaLcfcRc9crbJa0dgiT
▁แท็ก:VIe1fEc-gMhogCfgfofreSeLgS
▁ผอ:VIgCeWdZeqd9cVfme8eOdNgDgz
▁เลขเด็ด:VIdCfOd4f5e5fbiMfOfKg7g4h9
▁regimen:VIjUmXleiTf1ijebf-mCm3o9lE
▁แขก:VIfKfnezfugefTf9f5fse7g2fe
▁ประเทศจีน:VIejddfxdbcCe_gveDdZbOdLdx
▁คําค้น:VIffgwg9fhf-jogajKizhWjHhf
▁โทรศัพท์:VIfpf4eQkIhjg6hQg3h5hphnjG
▁ฮ่องกง:VIdDbFaeb7ZDe_bMa-c0arbpcu
▁inhibitor:VImRwLu_nng8iygekQmgnJnEl_
▁โรงแรมที่อยู่ใกล้:VIcdcCi7eTbBg1fnnnx5s-sfiF
▁บ้านเดี่ยว:VIeeejdze1e5eZfkfLg3fye8gN
▁ใบ:VIfghhh5g7gShKfxh3f1ftg7fg
▁สูง:VIfwfLeodkeAfOhOf-fefhfqgF
▁ไม่แน่ใจ:VIgBfbgDfqgPg5h9hZgPg9gJgc
▁มล:VIhnhFhVfohKguh5fXfffqgrhN
▁คู่:VIfVfkfUgHhUghhagefNf4fCgK
▁ปีการศึกษา:VIhneKgFghhgfvgof1i9fOj5iW
▁แก้ไข:VIdad3fHfAgjfziEgLgXgNgYiM
▁ต่ํา:VIhCgshphEfnhtjUhriLhMgMft
▁คอมพิวเตอร์:VIf4dUgef8eigAfegdg8gagcgi
▁นครราชสีมา:VIcgbjZqasbseUaZdgfubfg7dB
▁นัด:VIc3fjcOeOjuiwg-h0h5hVmFj-
▁เรอัล:VIdoh-f7huc7eLdZdZd-gsd6dM
▁บุรีรัมย์:VIc8f2gPdGdVgaeWfYgJgJiCee
▁ยาว:VIgNfWgkgUfafsgugRhMgpg1gV
▁onset:VIfNgUhvgggNekeSf5hPg5h2fg
▁นครปฐม:VIbnX5bIXuaWcqaEbHgJd1kGjt
▁ดํา:VIhEfjgte-f2gVgHfueLe_f5fx
▁สีแดง:VIkah4iYj8hSkBiWjlfoi0gUfZ
▁ประยุทธ์:VId-d9dYdqbwcAZigie5fEetgK
▁กิโลกรัม:VIiDeJhffNbidJhmeJgtgOgBcU
▁งวด:VId0d-dpfVh9ebj3gUiciajJjX
▁โปรแกรม:VIgIgni5i4fYhmiAf4i0iAk8lB
▁โบนัส:VIeug6e9hgc5fLjFhyizkSfCgK
▁ร่วมกับ:VIhSf8hdgIfvg3fQjQhShujbht
▁ราคาที่ดีที่สุด:VIfbe3fZfyeGf7gkf9iijTg4f3
▁อาทิตย์:VIhde1e3fih0e1grgKf2fUfGf3
▁ขาว:VIfCfWiGfKcJhsftdKehezfWdd
▁เอเชีย:VIe-ixlqeRdogifah_jHejhbdQ
▁สุขุมวิท:VId-bdf5fmcScRdBdkgCgHf3fB
▁ที่ดีที่สุดใน:VIejd-gjevcLgRf5hblck7kMfJ
▁ชนิด:VIfxgRhwgFg4gUgsgtiUhzgif-
▁บลูมฟิลด์:VIdCaWdOdtZLdgdncUeseBcraO
▁ลดราคา:VIfNfZhhgfdbe0hxfPiti-h-gp
▁แถมฟรี:VIfxezgdggdAejgmfXiwjEfwgA
▁เตือนตา:VIe_fUdTdhghg2iihmiMjOjcjF
▁นิมิตรกุล:VIdkfwgLcscLfshBfug-iehqff
▁ราคาโรงแรม:VIdRbuZdddfBedi9dNdzepdIfP
▁นาฬิกาข้อมือ:VIcxcacue9kKdsfHete9eIeWg0
▁สีชมพู:VIfQdBePdQendUf3frd5efgYh9
▁ไม่ต้องฝาก:VIe-dseEfVfSe_faeTgtfQe5fR
▁ดูหนังออนไลน์:VIcNZxZBdMbwbXb7cEgYiAdSd1
▁ผู้เข้าชม:VIdicodEeLeedYeWeLdbdmdZeY
▁แจกเครดิตฟรี:VIdtdDcOeTdPe-fMeeftfDeWdC
▁ล:VIehfxg2gJgmgrf4gmg0f9e1fU
▁บาคาร่าออนไลน์:VIbmdMZHdnb5bnefbveFhbckec
▁ภายใน:VIfDewf0fReyffegfkgSenhifi
▁ปทุมธานี:VIeta3didKZOe-e8ehglgVkCiE
▁เช็คราคา:VIdqeyfbete3h-i8iTi6l8jehV
▁หูฟัง:VIe3e2gXgxekfygNeveueffihI
▁เพิ่มเติมคลิ๊กที่นี่:VIeWbksKetc4qXjeqS07xNwPhh
▁ตั้ง:VIf1gJhYhIfigZg0hEh0gWkxj7
▁ส่งเร็ว:VIkkhZiqlQgMiegMjUi4jEj4hz
▁ผลการค้นหา:VIexdocJdIhTfqi0f8e_fkfWig
▁คัพ:VIeeZlcmbccCfsf7g3gbgSgPdN
▁ความเห็น:VIfXewgwfahyj1isnOjFj8kDgW
▁ด่วน:VIfBevcZgJhrhAfWgZf4d4g6hD
▁ความคิดเห็นที่:VIc_fKfzf9gXiIhnlBhKhai6gM
▁สัปดาห์:VIgfe0eUd_jVgxhwgjgGfYgRiV
▁โพสต์เมื่อ:VIYyZxYEc0jmYMcaYAWkVJXrcz
▁ระยอง:VIhBh9eRepduhtb8iIfafdfJdr
▁สถานที่พักที่คุ้มค่าที่สุดอันดับ:VIdpbobSb3dKfUfjfmhJh8hzfb
▁แผนที่:VIfCc0frjAfzgCfEdug8hli4kb
▁ไบนารี่ออฟชั่น:VIU7Y3W9i1QYTodPSBswucUpXz
▁วรรณกรรมสําหรับเด็ก:VIdObbdtZPbucof4fchPj0f9dK
▁assumptions:VIflgjhvdwgelalyrGk5kzkylC
▁กว่า:VIfpgSgUgkfOfQihfehYhahkgD
▁๕:VIgyfohDhnfMiDjxhqgSfwg5hv
▁เท่า:VIfzgTgwfug9gpjPiThqiHiShg
▁substrate:VIj7fKnRi2dTgEe3kziZg_hke-
▁เผยแพร่:VIfxfNezhqiGfogxendweafGis
▁ขึ้นไป:VIhNgGfMfxe9fBh9gCg8geggg6
▁ที่จะช่วยคุณประหยัดเงิน:VIdMbDhmczc3gZi1hul2oHldjy
▁เชลซี:VIfpf3hbkgcifEifdrb1euf7fz
▁เฟอร์นิเจอร์:VIfNccfhc0dSdHbfchelerfdc5
▁physiology:VIifh4izf6jWjIhgiOdYe8e6fs
▁ผ่าน:VIftf0fshCf3frgtgFhkgggRhC
▁ระดับ:VIh9feiug4gKgKjKjQlmkCl3hj
▁ภาษาอังกฤษ:VIiahPk6fUhVhyjoj7gUgHhmgl
▁ของคุณพร้อมส่วนลดมากมาย:VIc1bPe-bNZkcwdcgDlomMkkeW
▁คสช:VIZOXMbmZ0d7bzchbZcCalgAee
▁ร้อยละ:VIiAief7gqevhUlAjbg2i4iwhr
▁ผู้อ่าน:VIfYe4bhcth3ebgegNcEdqeeg8
▁ที่ดิน:VIgxe7gGexfJf-gsfqfZfzfWf-
▁เครื่องจักร:VIiveggZf_feepeId3e0frgpfl
▁หุ้น:VIiNh_h0gEfsh_hGikgyj9hvjr
▁สินค้าที่ดี:VIhueunrhIe6kkfTlslnpfmQf6
▁ที:VIgqg-hjhRgkgjgGfXfJdohKhU
▁หมายความว่า:VIcicrhUfTfneai3jeiUhDiNer
▁เสื้อผ้า:VIfTeYe1fSe-eFe7eTf3fbfOfQ
▁ยางรถตัก:VIcvaDbpbYaZdYZiZJaHa6YwbO
▁ถึงบ้านคุณ:VIfReNf0hHfBeJe6f0f9gEfbfa
▁สอบถาม:VIfGeLgSgpfSguhThKgrhRf7hM
▁อสังหาริมทรัพย์:VIeWdodCcTdwdnd4d_fCffe6fq
▁มากกว่า:VIf2gFfbf4enhkiKhoi6irinfw
▁กลับไปยังแผนที่:VIe7X6iHffX2cKZ9hEmjkXjKcd
▁ที่มีบริการจัดส่งสินค้าฟรี:VIfjcchGgNc6fPeGesg_hbfyd5
▁สปอร์ต:VIgSeHepgUb2ereIdzekf3fQfk
▁ออสเตรเลีย:VIdAaIcXXxY-cWaFaigteJcQZG
▁สเปค:VIgJdqi5hndmfEfDhCmjlIlEhu
▁ก็คือ:VIejfniUfxfIfxg2g-gMgrhfe6
▁สนใจสั่งซื้อ:VIgOdxjzh5grjSiJlynBoAoflT
▁ข่าวประชาสัมพันธ์:VIeicFeoehfBg0dfeIf9fufLhu
▁มือสอง:VIfsbPd0gkdwcPeudPhJhnd9cE
▁ที่พักแบบพิเศษ:VIe0b0dPcwdrdbdXeEkChyhCft
▁สีเขียว:VIjZf9iwhWfzgKfAgfethGgHdM
▁ลักษณะ:VIigjVj_hSjjjsiinTl8lVkbi9
▁เล่ม:VIfmf6i1frgnhKhrg0g9fOg-gY
▁สถานที่ท่องเที่ยว:VIeeb8dAc-gdfIeneZePgBduhC
▁ร้านอาหารใกล้กับ:VIc2a2gDb9b0ddbrh8m4lOlRgJ
▁หญิง:VIg9g4gogmgaf4gagIiSfniRim
▁โพสต์:VIe-e6eigJggd5fufIeweBenfb
▁ขายดีที่หนึ่ง:VIegeCgOeHecf-fXg0h2iOjGgB
▁พิเศษ:VIhCfIhHgDe6gvfZgGk3iCi7ge
▁ขั้น:VIhRfrf8gIgyfpiyinjqikkLiw
▁ทดลอง:VIh6fXgLhchNhOkLivhjjehUiV
▁ตั้งแต่วันที่:VIb2b8eOeMhzekf4dHgNdRfQeu
▁ลําโพง:VIfBdveriUeAd-gTeWfFdnftfN
▁ได้รับสินค้าเร็ว:VIfyelglfze7gRfHgIfmgrg-fu
▁แก้ไขล่าสุด:VIbTadaRbgfbdwhlcycsdVcIh4
▁หนังสือ:VIeeePf0ecfofQhqeqfOe_evgi
▁มือ:VIgJhTfihRhQfafhfRf_fXgKhF
▁โพสต์โดย:VIVqX_VTaNgZV5aXWWUOUEVpb9
▁คลิ๊กด้านล่างนี้:VIcldDg7fVhTizgsjAk7iqi-gC
▁ครม:VIfLcWgvbLhhjwfuewehcEjUfG
▁ฯ:VIiRhSjuiJfshqhohnhYf1hGfc
▁เม็ด:VIf4jahIgYhth9hxiRgwh6iJhH
▁เพื่อสั่งซื้อ:VIf0fTlFhdggjmh8lLn6l5oqjV
▁ประจําปีงบประมาณ:VIdBYoboavcZfpg6eBi4f0lbkA
▁ภาษา:VIgSgLief1g5gshOiyhJgahAfv
▁เทคโนโลยี:VIjSgVjth_gagLgne1f3gxf9i5
▁คลิกที่นี่:VIegfufMh9gqgSgYfng3hAfmgO
▁นั่นเอง:VIeqhMjlfqc2fceniphdhLkHeM
▁จันทร์โอชา:VIX_YTZuaZZ9bnbEeZebcceggS
▁ขายถูก:VIgagyiqi2dShvjNk3ksmbjQf_
▁เสาร์:VIgidhc8eEfTfAfcePeJe_fZg_
▁ปลอดภัย:VIgEfkf3gAfGgZe7gIfxhZgOiY
▁ราคาบอล:VIe3fbdQfWemhLk2gphIjqhGib
▁ปัจจุบัน:VIe-g_iChsiZgcgif_hfg9hGgl
▁ชื่อสินค้า:VIcbdbhdgmh6gcgxbkdIgIdmi9
▁เพียง:VIfPf_ghf1fygughhnkOh_hPgc
▁เว็บพนันออนไลน์:VIdJdvcNe4dSd_fTeZgDh9enfk
▁มาแล้ว:VIeIexfDgvfsfdgOffe2ezf2gM
▁หมายเหตุ:VIfghHjChqjVmGjppbnAjTjvhi
▁อร์:VIcFhHg3fLcoezfkaIdecBb9cb
▁ฟังเพลง:VIfze_ewhCgKfSgWfThIheh1hP
▁เบอร์:VIe2gDemg0hNgWgHe7fdgHf2gE
▁พรีเมียร์:VIdbeIeJdzboeafddEgVfGgscw
▁อบต:VIdiYYZNa3ZzcHcXY1eie6d7d7
▁ขวด:VIiBfThGfnfYgJf6f4eufSekfN
▁ปารีส:VIh3a_dYdjZwZtc_big6fShBgX
▁จันทร์:VIgVe9eUfpgjdJf_e4fidneJgW
▁อีกด้วย:VIeDfGfNeMe7e6fOgOfjgJfkeg
▁ตู้เย็น:VIhgcLgkfzdmeZdodLeWeMeedX
▁จริง:VIeEg0gZf_ehlGiQi8hYh9hMga
▁เซนติเมตร:VIevb4gheneQfGhufbh1guiLgf
▁โรงแรมที่ดีที่สุดใกล้:VIbUaeeVc7aTfxepkUu5sOpIf5
▁ราคาปกติ:VIeLdee9fleRfahrfEjLjKf2gY
▁ตรม:VIgacKgpeaehgRhAeXgOeVjHhI
▁ไม่พอใจยินดีคืนเงิน:VIdsb0eveOeSfpfAgbgHgvgNe_
▁ลําปาง:VIeramf8eLc_ekf-gvingYfxgm
▁เมื่อเวลา:VIdOdjeMfymQe4hCgWhVdciygi
▁contraindications:VIeMgGhZcjgog8gHgihFixgTgO
▁บางนา:VIfedHd-etd2fKdVflg9hNfseo
▁ด้านโรงแรม:VIeCbheGcxY6klcCnErCqAq4eP
▁เอส:VId9h4nIiudzeVfseggTevfxfm
▁สีน้ําเงิน:VIjAeLhahQfMeVhweCgLgRfae5
▁บาร์:VIe4fJeqflabeuddcvh2g0cscx
▁กรุ๊ป:VIgVgfgMeAfLe5c8f_gkfRipfh
▁ศุกร์:VId4docefIfvdheXdgfYfQe2fU
▁ตรวจสอบราคา:VIhIddn3hYZMpXrqsfvCyormkH
▁คูปอง:VIfQezfnfvdpfafBf0hYhvf5fS
▁ตั้งแต่:VIegfSgBf1g8fsf4fcgQfmgPfL
▁พี:VIidggeVfQdTb-b-fceIdreAf8
▁โปร:VIfgfvfJgtdadrfhengAfffaf9
▁รับข้อมูลเพิ่มเติมเกี่ยวกับห้องพักนี้:VIdydnesfMeIf_fuepflfqfmfE
▁แท้:VIf1gkh0g0e0iaguhUhAgffkfK
▁หัวหิน:VIb3cDbpdGcgcdcXbBdeeOedg7
▁ตารางเมตร:VIf9bsfydTcwe0god3hJfoiLgm
▁ฟรีค่าธรรมเนียมยกเลิกห้องพัก:VIcKcpdEesbhd3e_cWgGgcdvdw
▁ภาษีและค่าธรรมเนียม:VIfGaHc7b1aQcBetdwhUhScTeX
▁พิมพ์:VIe0eedjeWeVeEguc9dsdQf8hW
▁เสื้อยืด:VIf5cJbydrfRdPeme1eweZeaf1
▁เขียนเมื่อ:VIdkeOeEe2h5ergDfcdfbZdpdu
▁โรงแรมที่ดีที่สุด:VIcWcbdbcza-gkfPhZmTlMlGeV
▁causal:VIhwl7kdi0pErOjIzthOhZizfB
▁ระหว่าง:VIghffgvgOigfXg_g4h4g8h1fj
▁จากทั้งหมด:VIdYecd0d1gVgKfOfBf4e-eId9
▁พบว่า:VIgSizj9gDiImcl4qSgQkilCjl
▁ประกาศฟรี:VIeFcrdyfYd6fdfhdYgjgSfVgV
▁ยูฟ่า:VIdLa2dzbibRdReAcneAdudndn
▁ได้ง่ายขึ้น:VIgKfdksfxczjWiCm9l4lZnTlV
▁สั่งซื้อง่าย:VIeoePiJfcdhgrfmhFkJjPkjjW
▁อุตสาหกรรม:VIjUfJiefwd1fzcGeAeRe6d9dv
▁ผบ:VIdQeTZfcJescoeBdFZhdHfYhc
▁สพฐ:VIdqYtdgbwdFbZcgazhXd0gkev
▁prioritize:VIf0c4cfcqfZeteIf8qRp2ukm1
▁ดูบอลสด:VIfNdhc5gNfYeRf2dud4eYe1gG
▁รมว:VIdpZ7e2aVbze9aFecgZcjf0aa
▁เขียน:VIgbgthzgchfhEiCjthVf9iegx
▁แน่นอน:VIfXf5ffgNfWgnflg7hXhmgEgc
▁ติดตาม:VIgZgSgqhii1g-ioiqgggniFls
▁เจ:VIlIlnlAjugWeafzgAihfTiTfQ
▁ราชบุรี:VIc5iMauadgHbka_gFdvefcmfU
▁potency:VIp9oPk2fffRitgJjxhulVjrhu
▁แสดงเพิ่มด้วย:VIdlb0hdfQckhmg5kYl7iUfOd4
▁ประกาศนียบัตรชนะเลิศการบริการยอดเยี่ยม:VIZ-ZldSa1X7hRcLfrmGiIlpdG
▁ขวบ:VIaqajaxadeddweWciczY5cwcj
▁แบรนด์:VIg6gQiqgGdge6cGdRf5gfevdr
▁พร้อมด้วย:VIf6fVjOexemgadVj2j7gzjKeL
▁harms:VIgAgBhiefgMf1fYhXgUhpgnf0
▁จริงๆ:VIfYfthxgyefjthSlEijjjj3fK
▁ซื้อวันนี้:VIfFgJhbgog-gCgOgDiui1hUgt
▁กสทช:VIWBZVZQgeXjUAZrWdaAeIchd5
▁ถาม:VId_e1f5hGf5g6hthme7eudpfx
▁ร้านอาหารใกล้:VIatTqibdFXuf6demB1exTo1jS
▁ผลิตภัณฑ์นี้เป็นผลิตภัณฑ์ที่ได้รับความนิยมในเดือนนี้:VId9cohtbCZadVfZhNhdkolcg_
▁ผลิตภัณฑ์นี้เป็นผลิตภัณฑ์ใหม่ที่ขายโดยร้าน:VIaMaTj0cPXCalf3eid1gngvcb
▁ซึ่งจัดส่งจาก:VIjKgPjwmfelfujNkJgWhoiEd8
▁มีจําหน่ายที่:VIeFdEkBfbb7fsf7hYlUm-kjhr
▁ด้วยราคาถูกมาก:VIecdXelcpbKf_mVoDospQlThF
▁ราคานี้ถูกถ่ายใน:VIaGcycydmbGcjlEg2jAhjjsgk
▁โปรดตรวจสอบราคาล่าสุดที่นี่:VIZzZRb6alZEesmzgajklBf9fc
▁อะไรคือคุณสมบัติและข้อมูลจําเพาะของ:VIfWdrjseGdvhcivnEntn7oVid
▁ลองดูรายละเอียดด้านล่างนี้:VIbCZ5c2cXgkjKlXnkoVppkzhd
▁ขายโดย:VId2gCj0h8b4gJjCj3kDkykGgJ
▁ฟรีเครดิต:VIeleMd-fXdWfbfYekg4gSfPew
▁แผนที่ดาวเทียม:VIeJbogVekZUeEbYg4jtjqkYhJ
▁หยุดการอัพเดตแผนที่ของคุณชั่วคราว:VIeHcTfJe_fAdberffjxithUhj
▁ซูมเข้าเพื่อดูข้อมูลที่อัพเดตแล้ว:VIb7X1dqb3b3e5fCfMg2gvhEgG
▁รีเซ็ตการซูม:VIaWYFgcbiX4ZycMd4kqhqjcec
▁กําลังอัพเดตแผนที่:VIhFbLfiezcmdkfmfpjtiVjBjU
▁คอม:VIeyfBfggRf3gIfjf7fzgIfbfN
▁สโบเบ็ต:VIdkdyeed8b9djenc9fpf8eje8
▁ผลบอลสด:VIdNcXdAfGeke_gpdkcoczeWfj
▁มาตรา:VIcSfWfXe8lXlQlJmtj-gClflh
▁บัตรเครดิต:VIeTfsfbghcRidfVhnkri4gxeA
▁แผ่น:VIfpc4ebfKd7fYejeFgZf0gXhF
▁สงขลา:VIfVa2cReGdUdzdJcGgEeAf2dr
▁บันเทิง:VIc5f8ffeVgFfWdifoeKegcZeJ
▁โปรดดูชื่อและที่อยู่ของสถานที่บริการในภาษาท้องถิ่นเพื่อให้คุณเดินทางใน:VIcpT4bQccaIbkYGdukZhLj7cF
▁บางสิ่งที่น่าสนใจจาก:VIcIb3e5aogyg2jlq_lAoTmchB
▁สีเทา:VIhYgViYiQgBeehZezfKgMe7dO
▁ผู้หญิง:VIgFd-d5eogAfegJfyggfHgOhf
▁ล้านคน:VIeic4atc_epdff9dvdhc7jchA
▁บ้านมือสอง:VIenebeSfqf3eUfafHgKgoe5fC
▁adherence:VIfqhthMegelfBgIiIkAijhbiV
▁อีก:VIfvgLhDfPemfXf9gQgtg4gteF
▁ระบุว่า:VIc4eYhqeGf8jsh8k-ixh_iCgQ
▁ขึ้น:VIgJgie6fdg0gBh0gCf9f2gEhO
▁ตัวอักษร:VIgmhFgMg1gpfugchXgIeyebey
▁ลองค้นหาคําในรูปแบบอื่นๆ:VIY8XYVnV_dlcJe1gme8gGa5dW
▁เซ็นเตอร์:VIf_eSd_fEefg_fNechEgBh7gM
▁ยาง:VIisfThZg2fng0eDfrdiesbye5
▁นายกรัฐมนตรี:VIc1XEc9bLbeeFZmcDc9abhSiU
▁ทั่วไป:VIhlfci1gdi6juhPkGiwhhfbfg
▁และการรับประกัน:VIdfdlhMf2dmjWjmnMl8oBjNj-
▁ราคาไม่แพง:VIfvbjgMeBcSf3gtgHk_lshpfY
▁มูลค่า:VIidhghJgkfchQkOjlhsk3i6gy
▁พบกับ:VId3eKetejgRfCd9eue2fafrfJ
▁พระราม:VIfxfpehfLgOg6dzf9fXfXgDfm
▁ตาราง:VIgJfvftgQh5hihwfrg1g_iSjZ
▁พจนานุกรม:VId-cyfZbVgAfCfFg8fYe1eKdN
▁เพื่อให้ได้ผลลัพธ์มากขึ้นหรือน้อยลง:VIc6ckbibQdjeulKhNfcgVg6hf
▁ส่งฟรีทั่วไทย:VIfRdofZfJeQf_epeUhnfjg8fr
▁สําหรับข้อมูลเพิ่มเติมเกี่ยวกับรายละเอียดของผลิตภัณฑ์:VIdIc-i3eOeFhViLimjnj7jWhi
▁หรือคําถามอื่น:VIcFc_gjdzfrguihlljvjYhXeo
▁ที่สมบูรณ์จากผลิตภัณฑ์:VId9emmFd5b6h9gghmh-hUh4gW
▁พนันบอล:VIeeeFdnfMb-fDgsgkiPkRg0gs
▁คําติชม:VIdCcaihgAcugqgsnXksjxjPf4
▁เคส:VIgEfifvhph4hve9ivg6fEfnfN
▁สังคม:VIfLfWfkfXhsgWd3hVe7gGfzhO
▁อ่านรีวิวของ:VIZTcCjReva2hzkBrEutunrRif
▁อินเดีย:VIfBdegackgZgCg2eHglepebei
▁เป็นต้นไป:VIf-fshAh3htfhgrhSifgmiLg5
▁พนันออนไลน์:VIb0c1Ztd0cvdnf3eLf9i_eNfg
▁บาร์เซโลน่า:VIdkYKbfbnWsbSbWbJcVa5abZ6
▁รถยนต์:VIinfXg_gffmfPd3f5gzfffaeR
▁มากมาย:VIfoeQfFeTfff7frgdg6hnhdft
▁สปา:VIfzcueyeOdyfpdQdff6gOiIge
▁หวยออนไลน์:VIcHdLZwd-dhdHfydJe2gKctet
▁ลดราคาพิเศษ:VIgRgDm6ifcLiHiqi-qhqgnKh7
▁ทาวน์เฮ้าส์:VIfPdKd4etdvd5eZd2eCeqfogV
▁รีวิวร้านอาหาร:VIYHXZgcdaagjThokPl_koiSeC
▁บี:VIfYhihvf2e9gTfUfbgngKe2eB
▁เจมส์:VIj1cQhYdMcJdJePbJcJZcfQbU
▁กระบี่:VId7eHaxdfcLd-daePgBffeoeN
▁โรงพยาบาล:VIdqeAbeeHkElVfyeLdUenish6
▁ตลอด:VIfVeuesg3ggeie8eOfpfPgAgv
▁เยอรมัน:VIcggfg-dIdGe8ecfebZdXdFZH
▁อุดรธานี:VIfIXyamYebacja4ZqeyfKdseW
▁พรทิพย์:VIdndeePdJbUe0i9euhahiheh6
▁กล้อง:VIdreue5hNereaffeTfyeyeOe8
▁จํานวนผู้เข้าชม:VIbHZcYpbhfobzdzbUY-aQaQej
▁ช้อปง่าย:VIfjdtgSejc8fKfTfxivh4iHh4
▁ไฟ:VIjOhGhVizhIf8gPhOhAgNfVfd
▁ปตท:VIkFbBdsdAa2axeTdrdgd4cDgY
▁ผู้ผลิตและผู้จําหน่ายและโรงงาน:VIZhVwaUYZZaW-a0X5W2ZVYLeF
▁โพสเมื่อ:VIbSb3bXesgQcGeOchc9aHdmdq
▁ลาว:VIezeUiSiSdbcbfIhbkyjBhmgV
▁ดารา:VIdmfac_c2e7e1dWdHdXcxdfd3
▁หน้าที่:VIfmebejefhDf2efgjhKgNi4hF
▁แก้:VIdugbgrfZhHiKjjjAgpgXgeiC
▁หรือไม่:VIfbhBjWhigHhTiejQkCjMh0g3
▁เลขที่:VIdIeLexgzfogegpfAhlgZhwg4
▁ลา:VIczgdgGfrgxgCfpgReQfudEfI
▁ผกก:VIgrcmdKgJeBfzfMikgGeAhvgG
▁การพนันฟรี:VIeadJame6cEeyhaeKfFglcWff
▁irreversible:VIdfdCdob_eIdJepgDgXg8fwd1
▁นะคะ:VId9fXfmfpf1gggqgzg0f8hNgN
▁จีคลับ:VIcSfOdrgQdGdCeGd7eLe8ezeH
▁รายชื่อบริษัท:VIf5erhvf_eUhJeGgKjnkDiQg4
▁ตลอดเวลา:VIi2dUkEjhfzegdUkCoYlKkCgQ
▁๒๕๖๒:VIejdBfEgIf5eDfhbec5bkeufV
▁วิลล่า:VIZtZDWobKeZcCdLajdldLZ5bv
▁ของคุณ:VIeZeigngadLdxeSfVgzfbhAeZ
▁ที่ดีที่สุด:VIflfDfnfvdzgIfxgEiviuhzfb
▁แคนาดา:VIV3YcYnU6W0cNXhaxbaZYYxUz
▁นักศึกษา:VIhie_emfZgJebglg1hVgthUf7
▁สมัครแทงบอล:VIetfmeWgMfRfuhJgbhJiNgiiV
▁ตัน:VIlGgDh3hffbfChxgDfId2eOfh
▁สมุทรสาคร:VId_bCdveOcaeJbqdZh1fgg9eu
▁ขายที่ดิน:VIfZevgFf4dzfzhUgJgsh4gbgZ
▁คุณสามารถสั่งซื้อ:VIffeag4hzdCf0feiTkOlbktiy
▁สะดวก:VIgee4gdf8d9hCfBiglGmGj3jc
▁คําศัพท์:VIe2fWfmeNhtgSgahwfZflfIfm
▁โปรดไปที่ร้านค้าที่ผู้ขายอยู่ในร้าน:VIXjVVa6ZqYbbZcheei6hfh9cG
▁วัตต์:VIkwhyili4fWgNhHhmitg5g9fz
▁รับส่วนลดสูงสุด:VIcbd2cEcwWZbbiTefoVnwk7hJ
▁ได้ที่นี่:VIf8gDh7iVdcg6gJhMhhhxhafa
▁ยูเวนตุส:VIa5UWYTV2VqafbFXkdHbabwYm
▁มิลาน:VIcDc5d2cnc8exc8cOeUcIdWb0
▁เว็บบอร์ด:VIbrd0dcdGhPf6fshiddeDd-fD
▁รวดเร็ว:VIgmhjddg1bsg3eqjChrkJjtiO
▁น้ําหนัก:VIm9hehQgrezd4mRgsglgzeme0
▁ในประเทศไทย:VIdCeRexd_gkgbgahFjCh_iFhf
▁สีน้ําตาล:VIfdePjjeZfBfngTh8fPgeeWd9
▁คอร์ดเพลง:VIcNbLd3fIdif2gDeMgMdsgXgJ
▁ไฮโล:VIcbfOb1fMcadzeZb8fKg5eKe_
▁เตียง:VIgDf1gRgrfmhvgEfihyg7isfo
▁ดีที่สุด:VIeIdhcWeHb3f0fBefiijqhfe3
▁หมายเลข:VIejfPfEhgg4gfg2fDgpgjgags
▁ได้เลย:VIfjhzkOkUc1hAgsk1n2nOnRh4
▁ช้อปง่ายๆ:VIekdifreCdvere5evhHgzgxgb
▁ต่อไป:VIetfie-friIgQg7g1f_fkfog3
▁รศ:VIgNjKjnhQhghxgzhYgfg8hqfh
▁รางวัล:VIf2hofci5e-fgkYjTj8iaidhN
▁แปลว่าอะไร:VIdAcjgAfNfzc-jfhBeMeDf9d8
▁แปลภาษา:VIfPdYfRf7fDetkzgpeOd4fkgJ
▁เยอรมนี:VIcSdJficJbCcbb7cpfKeQdpaS
▁ในโรคสะเก็ดเงิน:VIfrgWh2gIhogxgWg6fdfhiIhI
▁บูรณศิลปิน:VIaacaddZGWfZWdjbRcGd-b6ae
▁agon:VIhYpCkriNh1fvdrh7fLiShmf1
▁เอ็ม:VIeMgSj3eTe6fVfDfmesc4gef8
▁บรรจุ:VIiXglhqghfogBg9g7glgzhAhN
▁ละคร:VIf4hUfYgjhrghgigIfXgWhUgw
▁เครดิตฟรี:VIcPc-bXd5Yoh3fRfzjhinfJbw
▁หลักสูตร:VIgjd9fJhLhZf3hze5gBe5iRjd
▁ไหม:VIgyibjGhsheg9gXg1hFgifreo
▁เกาหลี:VIdsfJgObxcQfadXetgKdOhCdT
▁เรื่องย่อ:VId3eMeferhRgTf6gagjgagrg1
▁ปีขึ้นไป:VIdzdPaqcrgEdfgmdVgIdee7f0
▁นครศรีธรรมราช:VIcrWdZ3ZNbodZdEcmgQdYhddd
▁ศธ:VIZSZzblehfjeXcsdJhQbphdex
▁เงินเดือน:VIZdc6dEgFdhiVnbhmisi4iIkL
▁เช็ค:VIgVfAf5hAg9j6jihkgwiEg-ih
▁ลําพูน:VIgUcLeqexdHcUhNdteQfkgCe0
▁ลีกา:VIdieGeHeWeyfZewfFfKf9eSd5
▁ไทยแลนด์:VIgDetgjgrcndcdZegj7fBlMlb
▁ตัวอย่างประโยค:VIc1acdJbMgpgXdBjRh0gYgBek
▁ถูกที่สุด:VIfYeoegfpfDflhHfXiEhdgGfr
▁ชาย:VIfchRfygHg5f0g7iag9f8faeF
▁โฆษณาฟรี:VIc6bzc1eZbmdKducUgSf7diep
▁สําหรับคุณ:VIf0hjiohVhDfJgYhrirh1gzfd
▁เมื่อปี:VIcxb-hte0dPfZdKfXjbgZk2dx
▁หงส์แดง:VId_cHdJdLb1gKdUdHdFeAe8al
▁โฮเต็ล:VIcabrcndiZcd_crb7gidZgUcR
▁ภาพถ่าย:VIdadMe0eCeTdMcneGdkbOb1cp
▁บีช:VIc0ceaob3bwbib2a_cBdccqeH
▁ความยาว:VIgYeLfkhNgqfah1fohIguf4hi
▁อินเตอร์เนชั่นแนล:VIapa6c4cnZXbJbXdLgpeNfraL
▁pharmacology:VIg0kGipfmgihbfgiHe2hhhihV
▁กว้าง:VIfad4gbghd-fsfnfNiMhPf8fE
▁สระว่ายน้ํา:VIezchdxb2bYgVcvhUiikLjGg6
▁เหย้า:VIeddRfVdBdBfAb9f8fXfPgjcK
▁ดูความหมาย:VIgWe0gIhNjCgckUkJgKh9ftf8
▁เวียดนาม:VIf-dciEfpctccdld7jogphSdc
▁ถูกกว่าใคร:VIePelgJezeNfuh9f6jqjUiEft
▁ผู้ชาย:VIf7gQfxe5gke5gfjHhfgge_dc
▁บมจ:VIiSghjAftcve8fKgZgdhXjHfr
▁พื้นที่:VIgTdwfBeif1f8gBfHhIf5hHhq
▁เยือน:VIg-eBd6gzgxewftiefqfykCgD
▁กกต:VIaSYzYfaJb_fRgNd-gmdZeXcI
▁ส่งฟรีถึงบ้าน:VIf5dme5hCcmeTefeff_gCgZfu
▁สิงคโปร์:VIcvb6dte7Z5d_bjcLhng1hvd2
▁คําค้นหา:VIeNfAdtejgRhrgnjYgkgeijjV
▁รุ่นที่:VIe1cAgagxe3dufLdahhf-iygI
▁ดีไหม:VId0gZjjiQdBgYh2kunwsflCg3
▁ยู:VIfte5d-dJeVd8fHa6dme9cUfI
▁ภ:VIhFgpfne6fOeIeegpeyflhOhN
▁ข่าวสาร:VIfHfUecfKhmibf8feeYfVe_gO
▁ไมล์:VIjrfWf2kzgJhSgle2gygggXfJ
▁ที่นี่:VIdVdpeherdfeOe8ebfQfbeHdz
▁สุพรรณบุรี:VIbEXucmd0aVbJZ3acfAgqhHgQ
▁ผศ:VIhxfahNfegRgIhwhYgkgFh4f5
▁สวัสดีครับ:VIb2ZifxfcaLbCc9cneveffDeZ
▁วีดีโอที่เกี่ยวข้องกับ:VIgMdPppfxfelyb9tipvndozem
▁จับมือ:VIf0ghc9fhg9dpeEfCekfWe-fx
▁จักรยาน:VIk0fGg9jge6e-ePe1ekgGcLcS
▁ในงาน:VIgBeqgkhtg9cedPgqeuaIhQei
▁ฟ้า:VIeydYdqemdweSd1fMiff2eteD
▁ในเด็ก:VIdwf-fJetgyhkf-gvc0blf3eK
▁เปลี่ยน:VIfPfIgKghfXeyive7g3h1gLhd
▁งวดวันที่:VIdJcrcdeqhRdqhmdfegeIfSg4
▁ซอง:VIglf9fshOf0fefZgfgUgxf0f8
▁ทีเด็ด:VIfYghdef2fFf-iZgDgHhEh5if
▁ฮิต:VIfIh2e4fSeOfmdofghchLhLef
▁ซอย:VIead-fwiUgvgSeUfufifQfAgI
▁บทที่:VId3gEhQeHhShPhnlnjDgbipfR
▁ศิลปิน:VIeCdWfNenbwbTdPcngGche9dh
▁๒๕๖๑:VIefdqhygLe7e3gAemhSdwiQiv
▁นครนายก:VIcka1dDcva1eBcqblgRevgHd8
▁สนับสนุน:VIfyfhghhleCiRgSjehqhHgAhc
▁ลาดพร้าว:VIbrdVcRd7eaeYcofIgigsgZgx
▁โหลด:VIkviMi0lugUe7iohgi9ihhVh3
▁อ่านเพิ่มเติม:VIf_fafgfYgNgdhAg2hdhhgfgD
▁ผู้สื่อข่าวรายงานว่า:VIYHWVZ2Znb3gBfZh7gdeZf8ci
▁มิลลิเมตร:VIeOd2fkejeufEg2dfflfAgJf1
▁ความรัก:VIfifbd1eRjzf9gRjLejf_fqf_
▁บอร์ด:VIfRfUd3ebepfDdvfigrfsgvfv
▁แซงต์:VIeMapdyehYQZ8ekbgfQeXhQgB
▁ปีที่ผ่านมา:VId8a3c0cPgceKfQe3escifKfm
▁ก็ได้:VIeIf5hLgbfbfRe_iEiviIgreo
▁สไตล์:VIe7dQdmdxerdVcHd-hFgLfif5
▁ที่นั่ง:VIhPdYd0dVf6e7bdfKkXiWlohp
▁โดยวิธีเฉพาะเจาะจง:VIfQfCend7f_gQfqhbjwg1iDg-
▁ผู้เข้าพัก:VIcDYqcTbebEfYgSkhmrkDjScr
▁ขณะนี้:VIe-fdfUgZhsf4g4grhEgAgVgZ
▁คอนโดมิเนียม:VIdSdIdebJdChMdcgvjpidjzez
▁จํานวนผู้ชม:VIa4byX4cagza_egasYJZXa3gN
▁แมนฯ:VIcneOeJcoaPeDfFdYdVctcQeE
▁๖:VIhsgXi4icgjgzhIgUeqe0gSfT
▁ประชาสัมพันธ์:VIesc-d9fBeJe9e6eygIfhfrha
▁แสดง:VIfxgQf0hShkhKgpf7efeBeBfs
▁ต่างๆ:VIg3ffmWg5dihhgfnJmLnGm4f-
▁จบ:VIdXe1fYgJf8hziSiLgOe-irhx
▁แพทย์:VIfvihgLhBjCmbf3g_hNhLk7g5
▁โปรโมชั่นพิเศษ:VIgMePfjgWeReeebexjLihh7gp
▁สถานี:VIiYf6gLiyhwgTf_fdhMfeh7iN
▁เทคนิค:VIglgbgTg5hXg8g3gFgNfnhIjz
▁กระเป๋าเดินทาง:VIjHeZeJg1e9eaf3fce_fgekfN
▁เช่า:VId6Z5bZekd0ezeic9hPgYfGfZ
▁แดง:VIf8hLe0f7g3hpfXggdxdyfldo
▁วัสดุ:VIh8fMh7fbgefpeMgZh6hsfufi
▁การศึกษา:VIgne5fsepgsg9hLg5hQhIixih
▁สนุก:VIeQfac4ezeScjedgidGf2cWe9
▁คลิกที่ปุ่มด้านล่างเพื่อดูข้อมูลเพิ่มเติมเกี่ยวกับโปรโมชั่นนี้:VIaaZmbSckaddXg4ionDlvjBeF
▁ล้อ:VIijdvgzipe6gteBhDibhkfzfR
▁คุณกําลังมองหา:VIfceMfDfafve1f6gqhTh6hxgK
▁และอื่นๆ:VIgCfqihf8e_fFfkhOh8hsf7d4
▁สะอาด:VIfzd4fhelfKguewe5fSfpg9gm
▁แอร์:VIgYgrepfMeydfeBdmepd1eVe5
▁โฆษณา:VIchc6dAeUdbeKeWc2gEeachen
▁อยุธยา:VIbEb7c4amZIafambGf-fce9eU
▁ผู้ใหญ่:VIejdpcjcwfRfVfLgcdhc_gjeO
▁กศน:VIfcd6ihfqe-cUc9e_d8d-eDaN
▁อย่างเช่น:VIdnekjVfXipjIhZmom9mykifT
▁จันทบุรี:VIbeWyZLaibicIbtcVefbNeBc5
▁ได้ที่:VIeefhfOh5frgWgDghjmhth7hw
▁แต้ม:VIgCgNeKfxhVh3kKi7iGh7kEi7
▁ออฟ:VIdpgwe4gIdreocwd9gZgkeneR
▁อาหารเสริม:VIg4ibgKead-f6fDe1exhldugF
▁ชั้นมัธยมศึกษาปีที่:VIexbYegakdtcxeGfKhHdvhdfT
▁จังหวัดเชียงใหม่:VIgtdngbgFe3fTfRf9iPh0h2ez
▁เธฒเธ:VIgWe7f_f1e9fLgNeReddcgSgk
▁ปิดความเห็น:VIa4dibAhmefe8fze9f1fbbyek
▁น้อย:VIfYeGfIe_f7fiiGgAgmevfAfc
▁สุราษฎร์ธานี:VIfJbEbgf5cScEbycxhZfQjkfc
▁กด:VIfagMfQhegZfhgufpgIflfmgt
▁กรกฏาคม:VIeteIe_doegdhdGeyeIcvfbcy
▁ก่อนหน้า:VIdCdneWeJiWdhendOe6dye3fT
▁๑๐:VIgcg4g-glgpgCfuhHhMgJgdfc
▁อีกมากมาย:VIfUdJf0fcdvedgNfCgPgqgJeA
▁ฉบับ:VIeghui0gpjxhKhzh2iIgmiWhO
▁ปีที่:VIf-fLh4fOhhgRgBfofkbwiIgx
▁แก้ไขครั้งสุดท้าย:VIcGapfTdycudmkDgui1iei9hi
▁inhibition:VIh3j5j2iOftgmf9hBjthRh5ij
▁สวย:VIbnd_d1eYdweSeGdbdtesfIho
▁ต้น:VIhBgjhoibhEhBh0ise5edgggV
▁การเมือง:VIfBewdvb1hOhLccfhcud_cieC
▁สินค้าใหม่:VIg0eRkbgzdjeweIdIfuhmgvf6
▁กาญจนบุรี:VIa9ZaZ3bKdhdebEd3eEdKddeI
▁เพชรบุรี:VIegYPZdZNZ3aEb4cKh2dNh-hJ
▁ราคาเริ่มต้นที่:VIaDZJbcfAZCbAiHbBjukfgWeM
▁คอร์ด:VIdod4dqfwdvhEgve6hofVg0gX
▁ที่อยู่ในภาษาท้องถิ่น:VId7aAg9bdf-c7eziMkwfIlGfV
▁สมัครคาสิโน:VIdDgqeQgyfSgQfbgCg4hrgJgu
▁ตรวจหวย:VIcue2cGfFeQgFiPgVgHhFfCge
▁สูตรบาคาร่า:VIeAhGdehnfYhJijg6hSjUjHj0
▁ปลา:VIeud4gHfzdNcjfXeif6fEeMgU
▁สสส:VIeFdEiPe0djcqdyb8hygMh0ez
▁๘:VIgchAe1fzgZewhRgMilgxfdeH
▁ประกาศผู้ชนะการเสนอราคา:VIZscuZqc6aOb_fma5f1egiTgm
▁รายการตั้งแต่:VIc5fBh0iLmMh0gng5lxg5lvi0
▁ดอร์ทมุนด์:VIU9WOZIZ3U0bDZqb9azdZaMYd
▁ญ:VIimicjpilgjigivi7gcfTiNgr
▁ถือ:VIgghKfcgqgPgshQhJh4hKh5hf
▁วันเสาร์ที่:VIc8YJaHdbfpavdtbQewbVcjfH
▁ดอกไม้:VIfreGeTfahAeafZgyf5fnfKfh
▁วัย:VIcadacFcUiFdZehfPeRcUfPdE
▁มาเก๊า:VIbyataga9ZwdTb5cYdNbycTbk
▁โพสต์ประกาศฟรี:VIa_aFa6cdc2bLdMaPd9dEcdeC
▁ขออภัย:VIdzeKfRflf8gSgfhniThae4f4
▁อเมริกา:VIgGgpjDe0bVdxcdcsg0eKgVco
▁มาเลเซีย:VIcSa7bnaibjdvfbcPeueqfBgx
▁ททท:VIcCbxcqdOdNevfSe1hbeki4hM
▁มอเตอร์:VIqHiDjwlsefdyePeif2eseAe4
▁เดอ:VIaTdleKcPYLXXbbcDbpeUeHaZ
▁อย:VIgvl-ohh-gMjagEh0heiGesgt
▁ตาก:VIgle3fQh9eKf-cTdrhYgWg3gU
▁ร้านค้า:VIe_dtgzflezfsd7ekgNgTfvfn
▁แรงม้า:VIqJjigGh-bCdDdOhffdfHe7bQ
▁เครื่องประดับ:VIcedEd9e_gMeEfId9gif5dcfd
▁อ้างจาก:VIeejEq9gVcDsblvxSwtpuohfE
▁อยู่ใช่ไหม:VIj9hslAiDh1f-fbitkHi2jtgx
▁กล้องวงจรปิด:VIa0bUbOfGb8cgciaac2eScehW
▁อพาร์ทเม้นท์:VIdwcjdrcIdreLe4fYgtfSgJe5
▁แพ็คคู่:VIfteFeBfmesd0e0eFe4gWfEgH
▁อาทิเช่น:VIdPejhweVhziIfvkPkaj6jVfk
▁อุบลราชธานี:VIciZNaMZCY4acbgZ3gWhSgce_
▁นะครับ:VIeUgPg5g-gygjhPhBhZglhChL
▁ถุง:VIhae3fggOfjfce-gjfSfudkei
▁ขายคอนโด:VIc3dga3eSd1gBfTefiDhqgbfF
▁อ่านรีวิว:VIfOe1gaf7fiiEhXj2hzi8hrhI
▁ตรว:VIhedRf1fNdtfkiGeof-eliziL
▁เกอร์ดาลีน:VIaMdTcibZbKcdaGbBb2cNbuYl
▁แรง:VIlIjzfmiShmfdg5hze0eQehe5
▁ร้านอาหารใน:VIdidMnRcsX6hQcYkWrqoKqUe-
▁โรงแรมขนาดเล็ก:VIdxbhexc_cWeOfNfPjuh2gVeC
▁ชนิดกระทู้:VIcTcidOduf7f0fYgEezdPgHf3
▁นักเรียน:VIhDfifdfkgbeFfRgzhLfxhzfp
▁คุณภาพดี:VIfIcjfXeXdGfke4e9hOifhffc
▁อินโดนีเซีย:VIXHW7aMU1XmZtb9aVeRd8cHaU
▁สน:VIgwgOiJiAg2hHgLhaf5d1g3f4
▁บริษัทฯ:VImUhAnFizb5iWbbjXnYnLn3ii
▁ก้อน:VIjLgth3gHe7fZhphUeoeYgld0
▁ฉะเชิงเทรา:VIgMYPbhbDbQeSaQfMe2cygJck
▁เว็บคาสิโน:VIeUftexgHfLfvfPfZfhf4e-fU
▁ชั้นประถมศึกษาปีที่:VIdwbedwbReBeVfQgfhmfwi-g5
▁สโบเบท:VIcvdHfpdWa7ctd6cHe_gMdnee
▁๙:VIgLg1ekg_f5fAe7f6eDe-gHdC
▁แบตเตอรี่:VIksgFhUh_fOflgQgUg4greRfs
▁คุณภาพสูง:VIetcsdrdTcGe2fAefgTgygzfP
▁ศิลปะ:VIcscfeTckb0axcvcCdzbXc9cZ
▁ออก:VIgBhlgYhPgYggf0fmglf_fbfp
▁วันจันทร์:VIflfBdzftiAfigdglfPgSfFgs
▁เครื่องใช้ไฟฟ้า:VIhhbkhVgcesclekbeeUeKeCeZ
▁เส้นทาง:VIm4fPi0pzg0hofWhuifjWiRiv
▁เส้น:VIhEgjhgjVghgthKf4f1gxfWgX
▁ความนิยม:VIgifpeKdWg7fuh-jWgghwjjiH
▁ยูนิต:VIhadwhRcabje0c_fwnVmcm4eK
▁เซี่ยงไฮ้:VId9ZxdgcqTDgWcRcmeedHe3Zo
▁มาตรฐาน:VIgTc2hGfbezi_isf-oJkLkcjB
▁ไทยลีก:VIafeFcTdSeFfhdcfJgMfygqf7
▁บันทึก:VIekeKe0f8l6j4jnhUdsdBhWkJ
▁ปิด:VIeqgOfpjkfQg0gterg8gVelgy
▁รร:VIfJhBggfNe3jWfSg-hpg0iHhR
▁เครื่องสําอาง:VIfkgsiBddgEfdd7e2e0fZgSe-
▁ใ:VIf_hshihkhCgrhGgygOf6hTg_
▁พร้อมรับส่วนลดสุดพิเศษ:VIc0dqfddmdYeweLeujBhvhifp
▁สูงสุด:VIiLgYe_gNddfoiAhdj2iDiXhB
▁ดูบอลออนไลน์:VIeaccbyfbdjdRfRd0e3ghelfd
▁ขึ้นอยู่กับ:VIfsfjfNfegVgqkUjYjDjxgigi
▁แว่นกันแดด:VIcUcKc6ZYbgb5brc9g8h-dXc-
▁คล็อปป์:VIbpVyXPZoZ0dxcSbKdwbyXzaL
▁บาเยิร์น:VIZyaQb-Y6WQdlZxabb-cUY_WJ
▁หวยลาว:VIa6dganecb1dWgme9gdiFd2fx
▁ทีวี:VIgNfjf4hrdSe7gDd1gRfnfpgz
▁ติดต่อเรา:VIfYfHgLjvgcg4fIguiyj_gaif
▁วง:VIhBfZgQg-gtfYekfnfceAf7fJ
▁ดูรูปภาพ:VIdWd6hWf1fIi4gaj2ljllkmhU
▁มิติ:VIi2eph2gQeQfniUgxhNgljChx
▁ชั่:VIe2esg3gpeZd4fufEgbgCgwgA
▁ไอ:VIdVhffSgDgUfugMgufXeaecfj
▁ราคาล่าสุด:VIi4iGkEhwcxhtmhh-kWljkjje
▁วันจันทร์ที่:VIeZdgeFgKgRd_gjhYh7gShdfv
▁เลขเด็ดงวดนี้:VIZ7cMa5cxeCcNgCcXcYdadYe_
▁ตั้งแต่เวลา:VIc1dFdTfLiNdsfMdmf5dte7ey
▁โควิด:VIZba4dxZqZ7hJWWa5dKb0c9aF
▁ชุดเรียนรู้คณิตศาสตร์เบื้องต้นสําหรับเด็ก:VIZ0aZcdcKfGfkmwdpejgsf1j2
▁ทีเด็ดบอล:VIfPfednfRdXgFiFgGgIhZiniB
▁ลาย:VIeKegf5e_geemgUf1fpfPekfl
▁คณิตศาสตร์:VIgwgqgwe-gFjyn9i0fkiPhyjY
▁ประเทศญี่ปุ่น:VIe8c8e5bNbgcwb9brhTdFfTcG
▁รังสิต:VIe5e6fFf-bXgTekfqgSgLiQgE
▁ที่ตั้ง:VIhDfMfZfHeeiWfmhSi-gulAkZ
▁หาดใหญ่:VId4cjbRd5eweFfWd8e2epeufF
▁อพาร์ทเมนท์:VIbFZGaSX4eHcLebctcublcxdq
▁สุดคุ้ม:VIdoeTdKeVdYeWele_hQiFh4gU
▁ยานพาหนะ:VIileOfvfVeMedcbe3fWeUeZcq
▁หนังใหม่:VIfQeyeifVe_fFe0eJeMfVevfZ
▁ตํารวจ:VIgFiEdif-hHizgdhob9bseli2
▁เผยแพร่เมื่อ:VIeeeMeTfuh-fJgWeBeBd_fBfv
▁รามอินทรา:VIcieVcMeSatfQaDeYgVfug3d_
▁รัสเซีย:VIe5gtgYdYdve2d_eAegclcsel
▁แพ็ค:VIiEfTfHgFeleleMfZg9hNgshO
▁โรนัลโด้:VIThZ4UjVFUTaNXLX7eBdXYtWd
▁ทรัมป์:VIfnbLgydvc0gof2eXe1bOf_gd
▁ภาพยนตร์:VIfHeKeOeCejeHcbdUf2fBfTeg
▁สระบุรี:VIeCYmdaaybRayYHbrhFeLftdW
▁ของเล่น:VIeDfje8fcdueieHeNdXe9dwef
▁ไทยวัฒนาพานิช:VIcZaMeSY9ULW_f7cPd8joeciA
▁ราคาส่ง:VIi2hZhIllenf9kafJink3fVgF
▁ตูลูส:VIekbbceerb-e0eqcmfMebghex
▁โตโยต้า:VIglfkfhfyege5ekd5f_fSf9f0
▁อินน์:VIcJdSeDdib2dyd5dOg0gNf3dI
▁ตราด:VIfgdDcCeHdkf7dGdDfLcweqgD
▁รับประกัน:VIeYeQfQgnejhJgJgSgthdgBhU
▁บราซิล:VIcOcRdJcVbIXbchZLfPehb-a6
▁๒๕๖๐:VIe-e1gCfnepfBfuelfNe4fVfD
▁วันที่ประกาศ:VIb2d2dXf8i3h3hUeDfoedgaiW
▁รัชดา:VIbefVcjbZdfficLeKf5efgwf0
▁ลดน้ําหนัก:VIh5h_j7gMbSeNjYdggshPgeh9
▁สวัสดีค่ะ:VIaMZqbodEcubpeNbvdAchcxfp
▁คาราโอเกะ:VIaXblarbKb1eMcUebf3e0chbR
▁ตาย:VIgch6gwhUgbhwhjhchGiFh1hq`;

return { PLAN_PROFILES, PLAN_SCALE, PLAN_VOCAB };
})();
const module11 = (() => {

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
const module10 = (() => {
const { reasoning, decisions, clinicalDrafts, decisionDraft, simulatedClinical } = module11;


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
const module9 = (() => {
const { STUDENTS } = module3;
const { starterSkill } = module5;
const { approvedContent, pendingContent } = module10;




const SEED_DATE = '2026-09-14T09:00:00.000Z';
const seedQuestionId = number => 'Q' + String(number).padStart(2, '0');

function createSeed() {
  const questions = [...approvedContent, ...pendingContent].map((item, index) => {
    const id = seedQuestionId(index + 1);
    const status = index < approvedContent.length ? 'approved' : 'pending';
    const revision = {
      ...item, ...starterSkill(index), choices: [...item.choices], id: id + '.r1', status, approvalOrder: 0,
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
const module12 = (() => {

// SHA-256 over UTF-8. A local implementation keeps file:// and non-secure local previews interoperable.
const constants = [
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
];
const rotate = (word,bits) => (word >>> bits) | (word << (32 - bits));

function sha256(text) {
  const input = new TextEncoder().encode(text);
  const bytes = new Uint8Array(Math.ceil((input.length + 9) / 64) * 64);
  bytes.set(input);
  bytes[input.length] = 0x80;
  const blocks = new DataView(bytes.buffer);
  blocks.setBigUint64(bytes.length - 8,BigInt(input.length) * 8n);
  const hash = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const words = new Uint32Array(64);
  for (let block = 0; block < bytes.length; block += 64) {
    for (let i = 0; i < 16; i++) words[i] = blocks.getUint32(block + i * 4);
    for (let i = 16; i < 64; i++) {
      const x = words[i - 15], y = words[i - 2];
      words[i] = words[i - 16] + (rotate(x,7) ^ rotate(x,18) ^ (x >>> 3))
        + words[i - 7] + (rotate(y,17) ^ rotate(y,19) ^ (y >>> 10));
    }
    let [a,b,c,d,e,f,g,h] = hash;
    for (let i = 0; i < 64; i++) {
      const first = h + (rotate(e,6) ^ rotate(e,11) ^ rotate(e,25))
        + ((e & f) ^ (~e & g)) + constants[i] + words[i];
      const second = (rotate(a,2) ^ rotate(a,13) ^ rotate(a,22)) + ((a & b) ^ (a & c) ^ (b & c));
      [a,b,c,d,e,f,g,h] = [(first + second) >>> 0,a,b,c,(d + first) >>> 0,e,f,g];
    }
    hash[0] += a; hash[1] += b; hash[2] += c; hash[3] += d;
    hash[4] += e; hash[5] += f; hash[6] += g; hash[7] += h;
  }
  return Array.from(hash,word => word.toString(16).padStart(8,'0')).join('');
}

return { sha256 };
})();
const module8 = (() => {
const { CLOS } = module3;
const { skillOf, validSkill, UNCLASSIFIED_SKILL } = module5;
const { activeRevision, validateQuestion } = module4;
const { createSeed } = module9;
const { sha256 } = module12;






const ROOM_DEFAULT_NAME = 'ชุดฝึก PHARM 201';
const ROOM_MAX_QUESTIONS = 10;
const ROOM_MAX_ROUNDS = 20;
const ROOM_MAX_BATCH = 20;
const ROOM_FILE_LIMIT = 128 * 1024;
const RESULT_FILE_LIMIT = 48 * 1024;
const validRoomId = value => typeof value === 'string' && /^R[0-9A-F]{16}$/.test(value);
const validPlayerId = value => typeof value === 'string' && /^P[0-9A-F]{20}$/.test(value);
const validQuestionId = value => typeof value === 'string' && /^Q\d{2,8}$/.test(value);
const validRevisionId = value => typeof value === 'string' && /^Q\d{2,8}\.r[1-9]\d{0,5}$/.test(value);
const validChecksum = value => typeof value === 'string' && /^[\da-f]{64}$/.test(value);

function exactKeys(value,keys) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value,key));
}

function randomRoomCode(prefix) {
  const random = globalThis.crypto;
  if (typeof random?.getRandomValues !== 'function') throw Error('เบราว์เซอร์สร้างรหัสสุ่มไม่ได้ ลองเปิดด้วยเบราว์เซอร์รุ่นใหม่');
  const bytes = random.getRandomValues(new Uint8Array(prefix === 'R' ? 8 : 10));
  return prefix + Array.from(bytes,value => value.toString(16).padStart(2,'0')).join('').toUpperCase();
}

const questionKeys = ['questionId','revisionId','clo','skillLevel','title','stem','choices','answer','rationale'];
const packageKeys = ['kind','version','roomId','name','checksum','questions'];
const resultKeys = ['kind','version','roomId','checksum','playerId','rounds'];
const usableText = (value,max) => typeof value === 'string' && Boolean(value.trim()) && value.length <= max;

function questionSnapshot(questionId,revision) {
  return {
    questionId,revisionId:revision.id,clo:revision.clo,skillLevel:skillOf(revision),
    title:revision.title,stem:revision.stem,choices:[...revision.choices],answer:revision.answer,rationale:revision.rationale
  };
}

function canonicalQuestion(item) {
  if (!exactKeys(item,questionKeys) || !validQuestionId(item.questionId) ||
    !validRevisionId(item.revisionId) || !item.revisionId.startsWith(item.questionId + '.') ||
    !(validSkill(item.skillLevel) || item.skillLevel === UNCLASSIFIED_SKILL.id) ||
    !usableText(item.title,120) || !usableText(item.stem,1200) || !usableText(item.rationale,1000) ||
    !Array.isArray(item.choices) || item.choices.length !== 5 || item.choices.some(choice => !usableText(choice,350)) ||
    validateQuestion({title:item.title,stem:item.stem,clo:item.clo,choices:item.choices,answer:item.answer,rationale:item.rationale}).length) {
    throw Error('ชุดฝึกมีข้อสอบไม่ครบหรือข้อมูลข้อสอบไม่ถูกต้อง');
  }
  return Object.fromEntries(questionKeys.map(key => [key,key === 'choices' ? [...item.choices] : item[key]]));
}

function checksumOf(roomId,questions) {
  // The label is display-only: link recipients can rebuild the identical exercise from a common bank.
  return sha256(JSON.stringify(['masteryos-room-1',roomId,questions]));
}

function validateName(name) {
  if (typeof name !== 'string' || !name.trim() || name.length > 70 || /[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(name))
    throw Error('ใช้ชื่อห้องสาธิต 1–70 ตัวอักษรในบรรทัดเดียว');
  return name.trim();
}

function roomPackage(roomId,name,questions) {
  if (!validRoomId(roomId)) throw Error('รหัสห้องไม่ถูกต้อง');
  name = validateName(name);
  if (!Array.isArray(questions) || questions.length < 1 || questions.length > ROOM_MAX_QUESTIONS)
    throw Error('ชุดฝึกต้องมี 1–10 ข้อ');
  const canonical = questions.map(canonicalQuestion);
  if (new Set(canonical.map(question => question.questionId)).size !== canonical.length)
    throw Error('ชุดฝึกมีข้อสอบซ้ำ');
  return {kind:'masteryos-room',version:1,roomId,name,checksum:checksumOf(roomId,canonical),questions:canonical};
}

function readRoomPackage(value) {
  if (!exactKeys(value,packageKeys) || value.kind !== 'masteryos-room' || value.version !== 1)
    throw Error('ไฟล์นี้ไม่ใช่ชุดฝึกห้องทดลอง MasteryOS');
  const book = roomPackage(value.roomId,value.name,value.questions);
  if (book.checksum !== value.checksum) throw Error('ตัวตรวจชุดฝึกไม่ตรง กรุณาขอไฟล์ชุดฝึกใหม่');
  return book;
}

function approvedRoomItems(state) {
  return state.questions.flatMap(question => {
    const revision = activeRevision(question);
    return revision?.status === 'approved' ? [questionSnapshot(question.id,revision)] : [];
  });
}

function freezeRoom(state,name,refs,roomId = randomRoomCode('R')) {
  if (!Array.isArray(refs) || refs.length < 1 || refs.length > ROOM_MAX_QUESTIONS)
    throw Error('เลือกข้ออนุมัติแล้ว 1–10 ข้อ');
  const index = new Map(approvedRoomItems(state).map(item => [item.questionId,item]));
  const items = refs.map(ref => {
    const item = index.get(ref.questionId);
    if (!item || item.revisionId !== ref.revisionId) throw Error('ข้อสอบเปลี่ยนฉบับแล้ว กรุณาตรวจรายการและเลือกใหม่');
    return item;
  });
  return roomPackage(roomId,name,items);
}

function roomSample(items) {
  const take = [];
  const use = item => { if (item && !take.includes(item)) take.push(item); };
  // A clean installation has all three CLOs and all three skills in this five-question sample.
  const example = ['Q02','Q11','Q21','Q14','Q24'].map(id => items.find(item => item.revisionId === id + '.r1'));
  if (example.every(Boolean)) return example;
  const newSkill = item => validSkill(item.skillLevel) && !take.some(picked => picked.skillLevel === item.skillLevel);
  for (const clo of CLOS) {
    const candidates = items.filter(item => item.clo === clo.id);
    use(candidates.find(newSkill) ?? candidates[0]);
  }
  for (const item of items) if (take.length < 5 && newSkill(item)) use(item);
  for (const item of items) if (take.length < 5) use(item);
  return take.slice(0,5);
}

function baseItems() {
  return new Map(approvedRoomItems(createSeed()).map(question => [question.revisionId,question]));
}

function roomLinkToken(book) {
  const base = baseItems();
  if (book.questions.some(item => JSON.stringify(item) !== JSON.stringify(base.get(item.revisionId)))) return null;
  return [book.roomId,book.checksum,book.questions.map(item => item.revisionId).join('~')].join('.');
}

function readRoomToken(token) {
  if (typeof token !== 'string' || token.length > 340) throw Error('ลิงก์ห้องทดลองไม่ถูกต้อง');
  const match = /^(R[0-9A-F]{16})\.([0-9a-f]{64})\.(Q\d{2,8}\.r[1-9]\d{0,5}(?:~Q\d{2,8}\.r[1-9]\d{0,5}){0,9})$/.exec(token);
  if (!match) throw Error('ลิงก์ห้องทดลองไม่ถูกต้อง ลองคัดลอกลิงก์ใหม่หรือขอไฟล์ชุดฝึก');
  const [,roomId,checksum,refs] = match;
  const base = baseItems();
  const questions = refs.split('~').map(id => base.get(id));
  if (questions.some(item => !item)) throw Error('เครื่องนี้ไม่มีข้อสอบฉบับเดียวกับลิงก์ กรุณาขอไฟล์ชุดฝึก JSON');
  const book = roomPackage(roomId,ROOM_DEFAULT_NAME,questions);
  if (book.checksum !== checksum) throw Error('เนื้อหาข้อสอบไม่ตรงกับลิงก์ กรุณาขอไฟล์ชุดฝึก JSON');
  return book;
}

function roomUrl(href,book) {
  const target = new URL(href);
  const token = roomLinkToken(book);
  if (!['http:','https:'].includes(target.protocol) || !token) return null;
  target.search = '';
  target.hash = 'student/rooms/join/' + token;
  target.username = '';
  target.password = '';
  return target.href;
}

async function readRoomJson(file,limit) {
  if (!file || !/\.json$/i.test(file.name) || file.size <= 0 || file.size > limit)
    throw Error('เลือกไฟล์ JSON ขนาดไม่เกิน ' + limit / 1024 + ' KB');
  try { return JSON.parse((await file.text()).replace(/^\uFEFF/,'')); }
  catch { throw Error('อ่านไฟล์ JSON ไม่ได้ ลองดาวน์โหลดไฟล์ใหม่'); }
}

function positionsFor(book,prior,mode) {
  if (mode === 'all') return book.questions.map((_,index) => index);
  if (mode !== 'review' || !prior.length) return [];
  const last = new Map();
  for (const round of prior) for (const event of round.answers) last.set(event.position,event.choice);
  return book.questions.flatMap((item,index) => last.has(index) && last.get(index) !== item.answer ? [index] : []);
}

const validChoiceInRoom = value => value === null || (Number.isInteger(value) && value >= 0 && value < 5);

function readRoomRounds(book,value,{allowEmpty = false} = {}) {
  if (!Array.isArray(value) || (!allowEmpty && !value.length) || value.length > ROOM_MAX_ROUNDS)
    throw Error('จำนวนรอบการฝึกในไฟล์ไม่ถูกต้อง');
  const rounds = [];
  for (const [i,round] of value.entries()) {
    if (!exactKeys(round,['mode','answers']) || !Array.isArray(round.answers))
      throw Error('โครงสร้างรอบฝึกไม่ถูกต้อง');
    const positions = positionsFor(book,rounds,round.mode);
    const complete = i < value.length - 1;
    if (!positions.length || round.answers.length > positions.length ||
      (complete && round.answers.length !== positions.length) || (!allowEmpty && !round.answers.length))
      throw Error('ลำดับรอบฝึกไม่ตรงกับชุดฝึก');
    const answers = round.answers.map((event,j) => {
      const position = positions[j];
      if (!exactKeys(event,['position','revisionId','choice']) || event.position !== position ||
        event.revisionId !== book.questions[position].revisionId || !validChoiceInRoom(event.choice))
        throw Error('ลำดับข้อ ฉบับข้อสอบ หรือตัวเลือกในผลไม่ตรงกับชุดฝึก');
      return {position,revisionId:event.revisionId,choice:event.choice};
    });
    rounds.push({mode:round.mode,answers});
  }
  return rounds;
}

function readRoomResult(book,value) {
  if (!exactKeys(value,resultKeys) || value.kind !== 'masteryos-room-result' || value.version !== 1)
    throw Error('ไฟล์นี้ไม่ใช่ไฟล์ผลห้องทดลอง MasteryOS');
  if (value.roomId !== book.roomId) throw Error('ไฟล์ผลมาจากห้องอื่น');
  if (!validChecksum(value.checksum) || value.checksum !== book.checksum) throw Error('ไฟล์ผลมาจากชุดข้อสอบคนละฉบับ');
  if (!validPlayerId(value.playerId)) throw Error('รหัสผู้เล่นในไฟล์ไม่ถูกต้อง');
  return {playerId:value.playerId,rounds:readRoomRounds(book,value.rounds)};
}

function makeRoomResult(book,player) {
  const result = {kind:'masteryos-room-result',version:1,roomId:book.roomId,checksum:book.checksum,
    playerId:player.playerId,rounds:player.rounds.filter(round => round.answers.length)};
  readRoomResult(book,result);
  return result;
}

return { ROOM_DEFAULT_NAME, ROOM_MAX_QUESTIONS, ROOM_MAX_ROUNDS, ROOM_MAX_BATCH, ROOM_FILE_LIMIT, RESULT_FILE_LIMIT, validRoomId, validPlayerId, exactKeys, randomRoomCode, questionSnapshot, readRoomPackage, approvedRoomItems, freezeRoom, roomSample, roomLinkToken, readRoomToken, roomUrl, readRoomJson, positionsFor, validChoiceInRoom, readRoomRounds, readRoomResult, makeRoomResult };
})();
const module7 = (() => {
const { exactKeys, freezeRoom, positionsFor, randomRoomCode, readRoomPackage, readRoomResult, readRoomRounds, ROOM_MAX_BATCH, ROOM_MAX_ROUNDS, validChoiceInRoom, validPlayerId } = module8;


const maxRooms = 10;
const maxSenders = 40;
const maxBytes = 750 * 1024;

const roomShelf = state => state.labRooms ?? {hosted:[],joined:[]};
const hostedRoom = (state,id) => roomShelf(state).hosted.find(room => room.book.roomId === id);
const joinedRoom = (state,id) => roomShelf(state).joined.find(room => room.book.roomId === id);

function checkRoomSpace(state) {
  if (new TextEncoder().encode(JSON.stringify(roomShelf(state))).length > maxBytes)
    throw Error('พื้นที่สำหรับห้องทดลองเต็ม ข้อมูลเดิมยังอยู่');
}

function validRoomShelf(shelf) {
  if (shelf === undefined) return true;
  if (!exactKeys(shelf,['hosted','joined']) || !Array.isArray(shelf.hosted) ||
    !Array.isArray(shelf.joined) || shelf.hosted.length > maxRooms || shelf.joined.length > maxRooms) return false;
  try {
    const codes = new Map();
    for (const [kind,list] of Object.entries(shelf)) {
      const seen = new Set();
      for (const room of list) {
        if (!exactKeys(room,['book',kind === 'hosted' ? 'submissions' : 'player'])) return false;
        const book = readRoomPackage(room.book);
        if (seen.has(book.roomId) || (codes.has(book.roomId) && codes.get(book.roomId) !== book.checksum)) return false;
        seen.add(book.roomId);
        codes.set(book.roomId,book.checksum);
        if (kind === 'hosted') {
          if (!Array.isArray(room.submissions) || room.submissions.length > maxSenders) return false;
          const people = new Set();
          for (const submission of room.submissions) {
            if (!exactKeys(submission,['playerId','rounds']) || !validPlayerId(submission.playerId) || people.has(submission.playerId)) return false;
            people.add(submission.playerId);
            readRoomRounds(book,submission.rounds);
          }
        } else {
          const player = room.player;
          if (!exactKeys(player,['playerId','rounds','feedback']) ||
            !validPlayerId(player.playerId) || typeof player.feedback !== 'boolean') return false;
          readRoomRounds(book,player.rounds,{allowEmpty:true});
          if (player.feedback) {
            const last = player.rounds.at(-1)?.answers.at(-1);
            if (!last || last.choice === null) return false;
          }
        }
      }
    }
    return true;
  } catch { return false; }
}

function createHosted(state,name,refs,id) {
  const book = freezeRoom(state,name,refs,id);
  if (hostedRoom(state,book.roomId) || joinedRoom(state,book.roomId)) throw Error('รหัสห้องซ้ำ กรุณาสร้างห้องอีกครั้ง');
  const shelf = state.labRooms ??= roomShelf(state);
  if (shelf.hosted.length >= maxRooms) throw Error('สร้างได้ไม่เกิน 10 ห้องบนเบราว์เซอร์นี้');
  const room = {book,submissions:[]};
  shelf.hosted.push(room);
  return room;
}

function ensureJoinMatches(state,book) {
  const sameCode = joinedRoom(state,book.roomId) ?? hostedRoom(state,book.roomId);
  if (sameCode && sameCode.book.checksum !== book.checksum)
    throw Error('รหัสห้องนี้ตรงกับห้องเดิม แต่ชุดฝึกคนละฉบับ ข้อมูลเดิมยังอยู่');
}

function joinRoom(state,value,playerId) {
  const book = readRoomPackage(value);
  ensureJoinMatches(state,book);
  const existing = joinedRoom(state,book.roomId);
  if (existing) return existing;
  const shelf = state.labRooms ??= roomShelf(state);
  if (shelf.joined.length >= maxRooms) throw Error('เก็บห้องที่เข้าร่วมได้ไม่เกิน 10 ห้องบนเบราว์เซอร์นี้');
  const code = playerId ?? randomRoomCode('P');
  if (!validPlayerId(code)) throw Error('รหัสผู้เล่นไม่ถูกต้อง');
  const player = {playerId:code,rounds:[],feedback:false};
  const room = {book,player};
  shelf.joined.push(room);
  return room;
}

function roomTurn(room) {
  const {book,player} = room;
  const round = player.rounds.at(-1);
  if (!round) return {kind:'intro'};
  const roundNumber = player.rounds.length;
  const positions = positionsFor(book,player.rounds.slice(0,-1),round.mode);
  const answered = round.answers.length;
  const last = round.answers.at(-1);
  if (player.feedback) {
    return {kind:'feedback',positions,answered,roundNumber,position:last.position,event:last,token:roundNumber + ':' + answered};
  }
  if (answered === positions.length) return {kind:'complete',positions,answered,roundNumber};
  return {kind:'question',positions,answered,roundNumber,position:positions[answered],token:roundNumber + ':' + answered};
}

function startRoomRound(room,mode,expectedRounds) {
  if (!room || room.player.rounds.length !== expectedRounds || !['intro','complete'].includes(roomTurn(room).kind))
    throw Error('รอบฝึกเปลี่ยนแล้ว กรุณาเปิดห้องเพื่อทำต่อ');
  if (room.player.rounds.length >= ROOM_MAX_ROUNDS) throw Error('ครบ 20 รอบแล้ว บันทึกไฟล์ผลไว้ได้');
  if (!positionsFor(room.book,room.player.rounds,mode).length) throw Error('ไม่มีข้อที่พลาดหรือข้ามให้ลองใหม่');
  room.player.rounds.push({mode,answers:[]});
}

function answerInRoom(room,token,choice) {
  const turn = room && roomTurn(room);
  if (turn?.kind !== 'question' || turn.token !== token) throw Error('ข้อฝึกเปลี่ยนแล้ว กรุณาตรวจข้อปัจจุบัน');
  if (!validChoiceInRoom(choice)) throw Error('เลือกหนึ่งคำตอบก่อนส่ง หรือกดข้ามข้อนี้');
  const item = room.book.questions[turn.position];
  room.player.rounds.at(-1).answers.push({position:turn.position,revisionId:item.revisionId,choice});
  room.player.feedback = choice !== null;
}

function continueRoom(room,token) {
  const turn = room && roomTurn(room);
  if (turn?.kind !== 'feedback' || turn.token !== token) throw Error('ข้อฝึกเปลี่ยนแล้ว กรุณาทำต่อจากข้อปัจจุบัน');
  room.player.feedback = false;
}

function trail(rounds) {
  return rounds.flatMap((round,index) => round.answers.map(item => [
    index + 1,round.mode,item.position,item.revisionId,item.choice
  ]));
}

function relation(before,after) {
  const previous = trail(before.rounds);
  const incoming = trail(after.rounds);
  for (let i = 0; i < Math.min(previous.length,incoming.length); i++) {
    if (JSON.stringify(previous[i]) !== JSON.stringify(incoming[i])) return 'conflict';
  }
  return incoming.length > previous.length ? 'extended'
    : incoming.length < previous.length ? 'older' : 'duplicate';
}

const messages = {
  new:'พร้อมเพิ่มผู้ส่งผล',extended:'พร้อมเพิ่มเฉพาะคำตอบต่อท้าย',older:'ผลชุดเก่า · ข้าม',
  duplicate:'ผลซ้ำ · ข้าม',conflict:'ประวัติขัดแย้ง · เก็บข้อมูลเดิม',full:'ครบ 40 ผู้ส่งผลแล้ว · ข้าม'
};

function stageRoomResults(room,batch) {
  if (!Array.isArray(batch) || batch.length > ROOM_MAX_BATCH) throw Error('นำเข้าได้ไม่เกินครั้งละ 20 ไฟล์');
  const people = new Map(room.submissions.map(item => [item.playerId,item]));
  const rows = batch.map((file,index) => {
    const label = 'ไฟล์ ' + (index + 1);
    if (file.error) return {label,status:'invalid',message:file.error};
    let incoming;
    try { incoming = readRoomResult(room.book,file.payload); }
    catch (error) { return {label,status:'invalid',message:error.message}; }
    const before = people.get(incoming.playerId);
    const status = before ? relation(before,incoming) : people.size >= maxSenders ? 'full' : 'new';
    if (status === 'new' || status === 'extended') people.set(incoming.playerId,incoming);
    return {label,playerId:incoming.playerId,status,message:messages[status]};
  });
  return {rows,submissions:[...people.values()],changed:rows.filter(row => ['new','extended'].includes(row.status)).length};
}

function importRoomResults(room,batch) {
  const result = stageRoomResults(room,batch);
  if (result.changed) room.submissions = result.submissions;
  return {rows:result.rows,changed:result.changed};
}

return { roomShelf, hostedRoom, joinedRoom, checkRoomSpace, validRoomShelf, createHosted, ensureJoinMatches, joinRoom, roomTurn, startRoomRound, answerInRoom, continueRoom, stageRoomResults, importRoomResults };
})();
const module2 = (() => {
const { CLOS, STUDENTS } = module3;
const { validateQuestion } = module4;
const { PLAN_PROFILES } = module6;
const { validSkill } = module5;
const { checkRoomSpace } = module7;






const BACKUP_LIMIT = 5_000_000;
const BACKUP_FORMAT = 'masteryos-backup';
const record = value => value && typeof value === 'object' && !Array.isArray(value);
const num = (value,max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= 0 && value <= max;
const text = (value,max) => typeof value === 'string' && value.length <= max;
const required = (value,max) => text(value,max) && Boolean(value.trim());
const date = value => text(value,40) && Number.isFinite(Date.parse(value));
const unique = items => new Set(items).size === items.length;
const clo = value => CLOS.some(item => item.id === value);
const origins = ['SEED','DEMO_INTERACTION'];
const skill = value => value === undefined || value === '' || validSkill(value);

function validCitation(source) {
  return record(source) && text(source.name,160) && required(source.text,24000) && num(source.startLine,400) &&
    source.startLine > 0 && num(source.endLine,400) && source.endLine >= source.startLine &&
    Array.isArray(source.lines) && source.lines.length === source.endLine - source.startLine + 1 &&
    source.lines.every((line,i) => line?.number === source.startLine + i && text(line.text,24000)) &&
    source.lines.map(line => line.text).join('\n') === source.text;
}

function validPlans(state,students) {
  const plans = state.teachingPlans ?? [];
  return unique(plans.map(plan => plan.id)) && plans.every(plan =>
    required(plan.title,160) && num(Number(plan.id.slice(2)),state.sequence) &&
    plan.topics.length <= 24 && unique(plan.topics.map(topic => topic.id)) &&
    plan.topics.every(topic => required(topic.title,100) && validCitation(topic.source) &&
      topic.id === 'line-' + topic.source.startLine &&
      PLAN_PROFILES.some(profile => profile.key === topic.profileKey && profile.clo === topic.clo) &&
      [...topic.conditions,...topic.activities].every(line => required(line,24000))) &&
    unique(plan.adjustments.map(row => row.topicId + ':' + row.scope)) &&
    plan.adjustments.every(row => text(row.activity,3500) && ['accept','edit','keep'].includes(row.action) &&
      (row.action === 'keep' || row.activity.trim()) &&
      (row.scope === 'cohort' || students.has(row.scope)) &&
      plan.topics.some(topic => topic.id === row.topicId)));
}

function validLink(plans,revision) {
  const link = revision.planLink;
  if (link === undefined) return true;
  const plan = plans.find(item => item.id === link?.planId);
  const topic = plan?.topics.find(item => item.id === link.topicId);
  return Boolean(topic && typeof link.aligned === 'boolean' && link.planTitle === plan.title &&
    link.topicTitle === topic.title && (!link.aligned || revision.clo === topic.clo) &&
    validCitation(link.source) && link.source.text === topic.source.text &&
    link.source.startLine === topic.source.startLine && link.source.endLine === topic.source.endLine);
}

function validRevision(revision,state) {
  return required(revision.title,200) && required(revision.stem,3500) && required(revision.rationale,2000) &&
    revision.choices.every(choice => required(choice,700)) && clo(revision.clo) && num(revision.answer,4) &&
    skill(revision.skillLevel) && validateQuestion(revision).length === 0 &&
    required(revision.source,200) && text(revision.reviewNote ?? '',1000) && date(revision.updatedAt) &&
    num(revision.approvalOrder ?? 0,state.sequence) && origins.includes(revision.dataOrigin) &&
    (revision.skillSuggestion === undefined || (validSkill(revision.skillSuggestion?.level) &&
      required(revision.skillSuggestion.reason,600))) && validLink(state.teachingPlans ?? [],revision);
}

function validHistory(state,students,revisions) {
  const attempts = new Map();
  for (const item of state.attempts) {
    const revision = revisions.get(item.revisionId);
    if (!revision || !['approved','superseded'].includes(revision.status) || !students.has(item.studentId) ||
      !num(item.order,state.sequence) || item.order === 0 || item.id !== 'A' + item.order ||
      attempts.has(item.id) || !origins.includes(item.dataOrigin) || !num(item.answer,4) ||
      item.correct !== (item.answer === revision.answer) || !date(item.at)) return false;
    attempts.set(item.id,item);
  }
  const open = new Set();
  const referenced = new Set();
  if (!unique(state.sessions.map(session => session.id))) return false;
  for (const session of state.sessions) {
    const {items,index,responses,skipped = []} = session;
    if (!/^P[1-9]\d*$/.test(session.id) || !num(Number(session.id.slice(1)),state.sequence) ||
      !students.has(session.studentId) || items.length > 5 || !unique(items.map(item => item.questionId)) ||
      !record(responses) || !date(session.startedAt) || (session.completedAt != null && !date(session.completedAt)) ||
      ![undefined,'daily','clo','review','retry','level'].includes(session.mode) ||
      (session.clo != null && !clo(session.clo)) || !clo(session.focus) || !skill(session.skillLevel) ||
      (session.endedEarly !== undefined && (typeof session.endedEarly !== 'boolean' || session.endedEarly && !session.completedAt)) ||
      (session.mode === 'retry' && (items.length !== 1 || session.questionId !== items[0].questionId)) ||
      !Array.isArray(skipped) || !unique(skipped) || skipped.some(i => !num(i,index) || Object.hasOwn(responses,i)) ||
      (session.selection !== undefined && (!num(session.selection,4) || session.completedAt || Object.hasOwn(responses,index)))) return false;
    if (!session.completedAt) {
      if (open.has(session.studentId)) return false;
      open.add(session.studentId);
    }
    for (const ref of items) {
      if (!['approved','superseded'].includes(revisions.get(ref.revisionId)?.status) ||
        ![undefined,null,'new','correct','incorrect'].includes(ref.prior)) return false;
    }
    for (const [key,id] of Object.entries(responses)) {
      const ref = items[Number(key)];
      const attempt = attempts.get(id);
      if (!/^[0-4]$/.test(key) || Number(key) > index || !ref || !attempt || referenced.has(id) ||
        attempt.sessionId !== session.id || attempt.studentId !== session.studentId ||
        attempt.questionId !== ref.questionId || attempt.revisionId !== ref.revisionId) return false;
      referenced.add(id);
    }
    for (let i = 0; i < index; i++) if (!Object.hasOwn(responses,i) && !skipped.includes(i)) return false;
    if (session.completedAt && !session.endedEarly &&
      (index !== items.length - 1 || (!Object.hasOwn(responses,index) && !skipped.includes(index)))) return false;
  }
  return referenced.size === attempts.size;
}

function verifyBackupState(state) {
  const students = new Set(state.students.map(item => item.id));
  if (students.size !== STUDENTS.length || state.students.length !== students.size ||
    !STUDENTS.every(item => students.has(item.id)) || !state.students.every(item => required(item.name,100)) ||
    !num(state.questionNumber) || !num(state.sequence) ||
    (state.mockGenerated !== undefined && typeof state.mockGenerated !== 'boolean') ||
    !validPlans(state,students)) throw Error('ข้อมูลผู้เรียนหรือแผนในไฟล์สำรองไม่ครบหรือไม่ตรงกัน');
  if (!state.questions.length || !unique(state.questions.map(question => question.id)))
    throw Error('ชุดคลังข้อสอบในไฟล์สำรองไม่ถูกต้อง');
  const revisions = new Map();
  for (const question of state.questions) {
    if (!/^Q\d{2,8}$/.test(question.id) || !num(Number(question.id.slice(1)),state.questionNumber) ||
      !question.revisions.length || [question.activeRevisionId,question.workingRevisionId].some(id => id !== null && !required(id,30)) ||
      (question.activeRevisionId && question.activeRevisionId === question.workingRevisionId))
      throw Error('รหัสข้อสอบหรือฉบับไม่ถูกต้อง');
    for (const [index,revision] of question.revisions.entries()) {
      const active = revision.id === question.activeRevisionId;
      const working = revision.id === question.workingRevisionId;
      if (revision.id !== question.id + '.r' + (index + 1) ||
        !(active ? revision.status === 'approved' : working ? ['draft','pending','returned'].includes(revision.status)
          : revision.status === 'superseded') || !validRevision(revision,state))
        throw Error('ตรวจฉบับข้อสอบ เฉลย และแผนที่เชื่อมโยงในไฟล์สำรอง');
      revisions.set(revision.id,revision);
    }
  }
  if (!validHistory(state,students,revisions)) throw Error('ประวัติ คำตอบ หรือตำแหน่งชุดฝึกในไฟล์สำรองขัดกัน');
  if (state.savedQuestions?.some(item => !['approved','superseded'].includes(revisions.get(item.revisionId)?.status)))
    throw Error('รายการข้อที่บันทึกไว้อ้างถึงฉบับที่ใช้ทบทวนไม่ได้');
  checkRoomSpace(state);
  return state;
}

return { BACKUP_LIMIT, BACKUP_FORMAT, verifyBackupState };
})();
const module15 = (() => {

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
const module14 = (() => {
const { SIM_AI } = module3;
const { starterSkill, templateSkill } = module5;
const { approvedContent, pendingContent, simulatedContent } = module10;
const { approvedV1, pendingV1, simulatedV1 } = module15;
const { SEED_DATE, seedQuestionId } = module9;






const thaiSeed = [...approvedContent, ...pendingContent];
const stock = new Map([...approvedV1, ...pendingV1].map((original, index) => {
  const id = seedQuestionId(index + 1);
  return [id, {
    original, translated: thaiSeed[index], skill:starterSkill(index),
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
  [original.title, { original, translated: simulatedContent[index], skill:templateSkill(index) }]));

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

function restoreStockSkills(state) {
  for (const question of state.questions) {
    const revision = question.revisions[0];
    if (revision?.id !== question.id + '.r1' || Object.hasOwn(revision,'skillLevel')) continue;
    const seed = stock.get(question.id);
    if (seed && revision.dataOrigin === 'SEED' && revision.source === seed.source &&
      [seed.original,seed.translated,previousThai.get(question.id)].some(item => item && sameContent(revision,item))) {
      Object.assign(revision,seed.skill);
    } else if (revision.source === SIM_AI) {
      const mock = [...mockDrafts.values()].find(item =>
        sameContent(revision,item.original) || sameContent(revision,item.translated));
      if (mock) Object.assign(revision,mock.skill);
    }
  }
}

function localizeSavedSeed(state) {
  restoreStockSkills(state);
  const referenced = new Set([...state.attempts,...(state.savedQuestions ?? [])].map(ref => ref.revisionId));
  for (const session of state.sessions) {
    for (const item of session.items) referenced.add(item.revisionId);
  }

  for (const question of state.questions) {
    const [revision] = question.revisions;
    // Bookmarks, practice sets and submissions keep the original revision wording and option indices.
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
const module16 = (() => {
const { CLOS } = module3;
const { activeRevision, pendingRevision, saveQuestion } = module4;



const storedPlans = state => state.teachingPlans ?? [];
const findPlan = (state,id) => storedPlans(state).find(plan => plan.id === id);
const validClo = id => CLOS.some(clo => clo.id === id);

function validPlanShelf(plans) {
  return plans === undefined || (Array.isArray(plans) && plans.every(plan =>
    /^TP\d+$/.test(plan?.id) && typeof plan.title === 'string' && Array.isArray(plan.topics) && plan.topics.length &&
    plan.topics.every(topic => /^line-\d+$/.test(topic?.id) && typeof topic.title === 'string' &&
      validClo(topic.clo) && typeof topic.profileKey === 'string' && typeof topic.source?.text === 'string' &&
      ['conditions','activities'].every(key => Array.isArray(topic[key]) && topic[key].every(line => typeof line === 'string'))) &&
    Array.isArray(plan.adjustments) && plan.adjustments.every(item => typeof item?.activity === 'string')));
}

function confirmTeachingPlan(state,title,entries) {
  title = title.trim();
  if (!title || title.length > 160) throw Error('ระบุชื่อแผนไม่เกิน 160 ตัวอักษร');
  const topics = entries.filter(entry => entry.include).map(({topic,confirmed}) => {
    if (!confirmed?.confirmed || !validClo(confirmed.clo) || !topic.title.trim() || topic.title.length > 100)
      throw Error('ระบุชื่อและเลือก CLO ให้ครบทุกหัวข้อที่ต้องการบันทึก หรือเลือกข้ามหัวข้อนั้น');
    return {
      id:topic.id,title:topic.title,conditions:[...topic.conditions],activities:[...topic.activities],
      clo:confirmed.clo,profileKey:confirmed.profileKey,source:topic.source
    };
  });
  if (!topics.length) throw Error('เลือกอย่างน้อยหนึ่งหัวข้อก่อนยืนยันแผน');
  const plans = state.teachingPlans ??= [];
  const signature = JSON.stringify({title,topics});
  const existing = plans.find(plan => JSON.stringify({title:plan.title,topics:plan.topics}) === signature);
  if (existing) return existing;
  const plan = {id:'TP' + (++state.sequence),title,topics,adjustments:[]};
  plans.push(plan);
  return plan;
}

function linkedQuestion(state,planId,topicId) {
  return state.questions.find(question => question.revisions.some(revision =>
    revision.planLink?.planId === planId && revision.planLink?.topicId === topicId));
}

function planQuestionRefs(state,planId,topicId) {
  const question = linkedQuestion(state,planId,topicId);
  const revision = question && activeRevision(question);
  return revision?.planLink?.aligned &&
    revision.planLink.planId === planId && revision.planLink.topicId === topicId
    ? [{questionId:question.id,revisionId:revision.id}] : [];
}

function savePlanQuestion(state,data,id,submit,{origin,keepAlignment} = {}) {
  const question = state.questions.find(item => item.id === id);
  const previous = question && (pendingRevision(question) ?? activeRevision(question));
  const link = previous?.planLink || origin;
  if (!link) return saveQuestion(state,data,id,submit);
  const plan = findPlan(state,link.planId);
  const topic = plan?.topics.find(item => item.id === link.topicId);
  if (!topic) throw Error('ไม่พบหัวข้อในแผน กรุณากลับไปเปิดแผนเดิม');
  const linked = linkedQuestion(state,plan.id,topic.id);
  if (linked && linked.id !== id) throw Error('หัวข้อนี้มีข้อสอบ ' + linked.id + ' แล้ว กรุณาเปิดข้อเดิม');
  const material = previous && (previous.stem !== data.stem.trim() || previous.answer !== data.answer ||
    previous.choices.some((choice,i) => choice !== data.choices[i]?.trim()));
  const aligned = data.clo === topic.clo && Boolean(keepAlignment || (!material && previous?.planLink?.aligned));
  const item = saveQuestion(state,data,id,submit);
  pendingRevision(item).planLink = {
    planId:plan.id,topicId:topic.id,planTitle:plan.title,topicTitle:topic.title,source:topic.source,aligned
  };
  return item;
}

function planScope(state,value) {
  if (value === 'cohort') return {kind:'cohort'};
  return state.students.some(student => student.id === value) ? {kind:'learner',studentId:value} : null;
}

const adjustmentFor = (plan,topicId,scope) =>
  plan.adjustments.find(item => item.topicId === topicId && item.scope === scope);

function savePlanAdjustment(state,planId,topicId,scope,action,activity) {
  const plan = findPlan(state,planId);
  if (!plan?.topics.some(topic => topic.id === topicId) || !planScope(state,scope) ||
    !['accept','edit','keep'].includes(action) || activity.length > 3500 || (action !== 'keep' && !activity.trim()))
    throw Error('ตรวจหัวข้อ ขอบเขต และข้อความกิจกรรมก่อนบันทึก (ไม่เกิน 3,500 ตัวอักษร)');
  const existing = adjustmentFor(plan,topicId,scope);
  const next = {topicId,scope,action,activity:activity.trim()};
  if (existing) Object.assign(existing,next);
  else plan.adjustments.push(next);
  return next;
}

const adjustmentLabel = action => ({accept:'รับข้อเสนอ',edit:'แก้ก่อนใช้',keep:'คงเดิม'})[action] ?? 'ยังไม่ได้เลือก';

function revisedPlanText(plan,scope) {
  return [plan.title,'แผนปรับกิจกรรมการสอน · ' + (scope === 'cohort' ? 'ระดับกลุ่ม' : 'ระดับรายบุคคล'),
    ...plan.topics.map(topic => {
      const choice = adjustmentFor(plan,topic.id,scope);
      return [topic.clo + ' | ' + topic.title, ...topic.conditions,
        'การตัดสินใจของอาจารย์ — ' + adjustmentLabel(choice?.action),
        ...((choice ? [choice.activity].filter(Boolean) : topic.activities).map(line => 'กิจกรรม — ' + line))
      ].join('\n');
    })
  ].join('\n\n') + '\n';
}

return { storedPlans, findPlan, validPlanShelf, confirmTeachingPlan, linkedQuestion, planQuestionRefs, savePlanQuestion, planScope, adjustmentFor, savePlanAdjustment, adjustmentLabel, revisedPlanText };
})();
const module13 = (() => {
const { BACKUP_FORMAT, BACKUP_LIMIT, verifyBackupState } = module2;
const { STORAGE_KEY } = module3;
const { createSeed, SEED_DATE } = module9;
const { localizeSavedSeed } = module14;
const { validRoomShelf } = module7;
const { validPlanShelf } = module16;







const BACKUP_KEY = STORAGE_KEY + '-last-good';
const clone = value => JSON.parse(JSON.stringify(value));
const pack = (state, generation, previous) => JSON.stringify({ generation, state, ...(previous && {previous}) });
const temporaryWarning = 'กำลังใช้งานชั่วคราว เบราว์เซอร์บันทึกการเปลี่ยนแปลงไม่ได้ ข้อมูลที่เพิ่งทำอาจหายเมื่อโหลดหน้าใหม่';
const recoveryWarning = 'เปิดข้อมูลที่บันทึกไว้ไม่ได้ ข้อมูลเดิมยังอยู่ การเปลี่ยนแปลงในโหมดกู้คืนจะอยู่ชั่วคราว';

function isState(state) {
  if (![1,2].includes(state?.version) || !validPlanShelf(state.teachingPlans) || !validRoomShelf(state.labRooms) || !Number.isSafeInteger(state.sequence) || !Number.isSafeInteger(state.questionNumber)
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
  const saved = state.savedQuestions;
  if (saved !== undefined && (!Array.isArray(saved) || saved.length > 300 ||
    !saved.every(item => item && Object.keys(item).length === 2 && validRef(item)) || new Set(saved.map(item => item.revisionId)).size !== saved.length)) return false;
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

function decode(raw, imported = false) {
  const parsed = JSON.parse(raw,imported ? (key,value) => {
    if (['__proto__','prototype','constructor'].includes(key)) throw Error('รูปแบบคีย์ในไฟล์สำรองไม่ถูกต้อง');
    return value;
  } : undefined);
  if (imported && (!parsed || !Object.hasOwn(parsed,'generation') || !Object.hasOwn(parsed,'state') ||
    (Object.hasOwn(parsed,'format') ? parsed.format !== BACKUP_FORMAT || parsed.version !== 4 ||
      Object.keys(parsed).length !== 4 : Object.keys(parsed).length !== 2)))
    throw Error('เลือกไฟล์สำรองข้อมูลทั้งหมดของ MasteryOS รุ่น V3 หรือ V4');
  const enveloped = parsed && Object.hasOwn(parsed, 'generation');
  const { generation, state } = enveloped ? parsed : { generation:0, state:parsed };
  if (!Number.isSafeInteger(generation) || generation < 0 || !isState(state)) throw Error('อ่านข้อมูลสำรองชุดนี้ไม่ได้');
  const previous = !imported && parsed.previous && Number.isSafeInteger(parsed.previous.generation) &&
    parsed.previous.generation >= 0 && parsed.previous.generation < generation && isState(parsed.previous.state)
    ? parsed.previous : undefined;
  const current = localizeSavedSeed(migrate(state));
  return {generation,state:imported ? verifyBackupState(current) : current,previous};
}

function readBackup(raw) {
  if (typeof raw !== 'string' || new TextEncoder().encode(raw).length > BACKUP_LIMIT)
    throw Error('ไฟล์สำรองต้องเป็น JSON ขนาดไม่เกิน 5 MB');
  try { return decode(raw.replace(/^\uFEFF/,''),true).state; }
  catch (error) {
    throw Error(/[\u0e00-\u0e7f]/.test(error.message) ? error.message : 'อ่านไฟล์ JSON ไม่ได้หรือข้อมูลเสียหาย');
  }
}

function backupText(state,generation = 0) {
  return JSON.stringify({format:BACKUP_FORMAT,version:4,generation,state});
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
      return snapshot.previous ? pack(snapshot.state,snapshot.generation) :
        snapshot.raw ?? pack(snapshot.state,snapshot.generation ?? 0);
    },
    commit(snapshot, change, { reset = false, restore, expected, requireRoomSpace = false, requireSpace = '' } = {}) {
      const replacing = reset || restore !== undefined;
      if (expected && (snapshot.raw !== expected.raw || snapshot.generation !== expected.generation))
        return {snapshot,saved:false,blocked:'ข้อมูลเปลี่ยนหลังเปิดตัวอย่าง กรุณาตรวจอีกครั้งก่อนยืนยัน'};
      const spaceMessage = requireSpace || (requireRoomSpace ? 'พื้นที่เบราว์เซอร์ไม่พอสำหรับบันทึกห้องทดลอง ข้อมูลเดิมยังอยู่' : '');
      if (replacing && snapshot.mode !== 'ready') return {snapshot, saved:false, blocked:'คืนค่าไม่ได้ เพราะต้องอ่านและบันทึกข้อมูลได้ก่อน ข้อมูลปัจจุบันยังอยู่'};
      if (snapshot.mode === 'ready') {
        try {
          const current = storage.getItem(STORAGE_KEY) ?? null;
          if (current !== snapshot.raw) {
            return {snapshot:this.load(), saved:false, blocked:'ข้อมูลเปลี่ยนจากอีกแท็บ โหลดข้อมูลล่าสุดให้แล้ว กรุณาลองอีกครั้ง'};
          }
        } catch {
          if (replacing || spaceMessage) return {snapshot,saved:false,blocked:'ตรวจสอบพื้นที่บันทึกไม่ได้ ข้อมูลปัจจุบันยังอยู่'};
          return this.commit({...snapshot,mode:'temporary',warning:temporaryWarning},change);
        }
      }
      const draft = clone(snapshot.state);
      const result = change(draft);
      if (result === false) return {snapshot, saved:false, result};
      let state = reset ? createSeed() : draft;
      if (restore !== undefined) {
        try {
          if (!isState(restore)) throw Error();
          state = verifyBackupState(clone(restore));
        } catch {
          return {snapshot,saved:false,blocked:'ข้อมูลที่จะกู้คืนไม่ครบหรือขัดกัน ข้อมูลปัจจุบันยังอยู่'};
        }
      }
      if (snapshot.mode !== 'ready') return {snapshot:{...snapshot,state}, result, saved:false};
      const generation = snapshot.generation + 1;
      if (!Number.isSafeInteger(generation)) return {snapshot,saved:false,blocked:'หมายเลขรุ่นในเบราว์เซอร์เกินขอบเขต กรุณาสำรองข้อมูลไว้'};
      // Store the undo snapshot with the replacement so they succeed or fail together.
      const previous = replacing ? {generation:snapshot.generation,state:snapshot.state} : snapshot.previous;
      const raw = pack(state,generation,previous);
      try {
        if (reset || (!replacing && snapshot.raw !== null)) storage.setItem(BACKUP_KEY,this.backup(snapshot));
        if ((storage.getItem(STORAGE_KEY) ?? null) !== snapshot.raw) {
          return {snapshot:this.load(), saved:false, blocked:'ข้อมูลเปลี่ยนจากอีกแท็บ โหลดข้อมูลล่าสุดให้แล้ว กรุณาลองอีกครั้ง'};
        }
        storage.setItem(STORAGE_KEY,raw);
        return {snapshot:{state,generation,raw,previous,mode:'ready',warning:''}, result, saved:true};
      } catch {
        if (spaceMessage) return {snapshot,saved:false,blocked:spaceMessage};
        return replacing
          ? {snapshot, saved:false, blocked:'พื้นที่ไม่พอสำหรับแทนที่และเก็บสำเนาก่อนหน้า ข้อมูลปัจจุบันยังอยู่'}
          : {snapshot:{...snapshot,state,mode:'temporary',warning:temporaryWarning}, result, saved:false};
      }
    }
  };
}

return { BACKUP_KEY, readBackup, backupText, openDemo };
})();
const module17 = (() => {
const { CLOS, COURSE, DEMO_STUDENT } = module3;
const { level } = module4;



const glyphs = {
  bookmark: '<path d="M6 21V4h12v17l-6-4z"/>' ,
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

function analysisNav(page) {
  return '<nav class="analysis-nav" aria-label="มุมมองการวิเคราะห์">' +
    [['analytics','ราย CLO','chart'],['learners','รายบุคคล','users'],['items','วิเคราะห์รายข้อ','chart']].map(([slug,label,glyph]) =>
      '<a href="#faculty/' + slug + '"' + (slug === page ? ' aria-current="page"' : '') + '>' +
      icon(glyph,18) + esc(label) + '</a>').join('') + '</nav>';
}

const routeLink = (role,page,label,classes = 'btn secondary',end = '') =>
  '<a class="' + classes + '" href="#' + role + '/' + page + '">' + esc(label) + (end ? icon(end,17) : '') + '</a>';
const button = (label,action,classes = 'btn primary',glyph = '',id = '') =>
  '<button type="button" class="' + classes + '" data-action="' + action + '"' + (id ? ' data-id="' + esc(id) + '"' : '') + '>' +
  (glyph ? icon(glyph,17) : '') + esc(label) + '</button>';

function shell(role,page,content,pending,warning,recoveryAction = '',mode = 'ready') {
  const storageNote = mode === 'ready' ? 'ผลฝึกเก็บในเบราว์เซอร์นี้เท่านั้น' : 'ผลฝึกรอบนี้อยู่ชั่วคราวในแท็บนี้';
  const menu = MENUS[role];
  const nav = menu.map(([slug,label,glyph,short]) =>
    '<a class="nav-link" href="#' + role + '/' + slug + '"' + (page === slug ? ' aria-current="page"' :
      (role === 'faculty' && ((['learners','items'].includes(page) && slug === 'analytics') || (['plan','rooms','data'].includes(page) && slug === 'overview'))) ||
      (role === 'student' && page === 'rooms' && slug === 'dashboard') ? ' aria-current="location"' : '') +
    '>' + icon(glyph,19) + '<span class="nav-full">' + esc(label) + '</span> <span class="nav-short">' +
    esc(short ?? label) + '</span>' + (slug === 'queue' && pending ? ' <span class="nav-count">' + pending + '</span> <span class="sr-only">รายการรอตรวจ</span>' : '') +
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

return { icon, esc, letter, pct, number, formatDate, findClo, badge, cloChip, masteryBadge, demoStudent, subjectArt, MENUS, analysisNav, routeLink, button, shell, heading, cardHead, empty };
})();
const module1 = (() => {
const { BACKUP_LIMIT } = module2;
const { readBackup } = module13;
const { button, esc, heading, number, routeLink } = module17;




async function readBackupFile(file) {
  if (!/\.json$/i.test(file.name) || !Number.isSafeInteger(file.size) || file.size < 1 || file.size > BACKUP_LIMIT)
    throw Error('เลือกไฟล์สำรองข้อมูลทั้งหมด .json ขนาดไม่เกิน 5 MB');
  const data = await file.arrayBuffer();
  if (data.byteLength !== file.size) throw Error('ไฟล์สำรองอ่านได้ไม่ครบ ลองเลือกไฟล์อีกครั้ง');
  let text;
  try { text = new TextDecoder('utf-8',{fatal:true}).decode(data); }
  catch { throw Error('ไฟล์สำรองต้องใช้ข้อความ JSON แบบ UTF-8'); }
  return readBackup(text);
}

function totals(state) {
  return [
    ['แผนที่ยืนยัน',state.teachingPlans?.length ?? 0],
    ['ข้อสอบในคลัง',state.questions.length],
    ['ฉบับข้อสอบ',state.questions.reduce((sum,question) => sum + question.revisions.length,0)],
    ['ห้องที่สร้าง',state.labRooms?.hosted.length ?? 0],
    ['ห้องที่เข้าร่วม',state.labRooms?.joined.length ?? 0],
    ['ชุดฝึกค้าง',state.sessions.filter(item => !item.completedAt).length],
    ['ประวัติคำตอบเดโม',state.attempts.length],
    ['ข้อที่บันทึกไว้',state.savedQuestions?.length ?? 0]
  ];
}

function comparison(current,incoming) {
  const counts = totals(incoming);
  return `<table class="data-compare"><thead><tr><th scope="col">ข้อมูล</th><th scope="col">ปัจจุบัน</th><th scope="col">ที่จะกู้คืน</th></tr></thead><tbody>
    ${totals(current).map(([label,count],i) => `<tr><th scope="row">${label}</th><td>${number(count)}</td><td>${number(counts[i][1])}</td></tr>`).join('')}</tbody></table>`;
}

function dataCenter(snapshot,preview,status) {
  const ready = snapshot.mode === 'ready';
  const canDownload = snapshot.mode !== 'recovery' || snapshot.generation !== undefined;
  return heading('ศูนย์ข้อมูล','ย้ายข้อมูลเดโมทั้งหมดไปยังอีกเบราว์เซอร์ หรือย้อนกลับไปใช้ข้อมูลก่อนแทนที่',
    routeLink('faculty','overview','กลับภาพรวม','btn quiet')) +
    `<section class="card data-intro"><h2>ใช้ไฟล์สำรองของอาจารย์เท่านั้น</h2>
      <p>ไฟล์นี้เก็บข้อมูลทั้งระบบในเบราว์เซอร์ รวมถึงคลังข้อสอบทุกฉบับ เฉลย แผน ห้อง และประวัติ ผู้ใช้เดโมสลับบทบาทได้โดยไม่มีการยืนยันตัวตน เก็บไฟล์ไว้กับอาจารย์ ห้ามส่งไฟล์นี้ให้ผู้ร่วมทดลองและห้ามใส่ข้อมูลผู้ป่วยหรือข้อมูลส่วนตัวจริง</p>
      <dl class="data-file-types">
        <div><dt>ไฟล์สำรองข้อมูลทั้งหมด</dt><dd><code>MasteryOS-backup.json</code> · ใช้ย้ายข้อมูลที่ศูนย์ข้อมูล</dd></div>
        <div><dt>ไฟล์ชุดฝึก</dt><dd><code>MasteryOS-room-*.json</code> · อาจารย์ส่งให้ผู้เรียนจากหน้าห้อง</dd></div>
        <div><dt>ไฟล์ผลการฝึก</dt><dd><code>MasteryOS-result-*.json</code> · ผู้เรียนส่งกลับให้อาจารย์นำเข้าที่ห้องเดิม</dd></div>
      </dl>
      ${canDownload ? button('สำรองข้อมูลทั้งหมด','data-export','btn primary','download') : ''}</section>
    <div class="lab-two data-actions"><section class="card"><h2>กู้คืนข้อมูลทั้งหมด</h2>
      ${ready ? `<label class="field">เลือกไฟล์สำรอง เช่น MasteryOS-backup.json (V3 หรือ V4)
        <input id="data-file" type="file" accept=".json,application/json"></label>` :
        '<p>เปิดข้อมูลปัจจุบันหรือพื้นที่บันทึกไม่ได้ การกู้คืนจะใช้ได้เมื่อเบราว์เซอร์อ่านและบันทึกได้ตามปกติ</p>'}
      <p id="data-status" role="status">${esc(status)}</p>
    </section><section class="card"><h2>ย้อนกลับหรือคืนค่าตัวอย่าง</h2>
      <p>ระบบเก็บสำเนาก่อนการแทนที่หรือคืนค่าครั้งล่าสุดไว้ในเบราว์เซอร์นี้</p>
      ${snapshot.previous ? button('ตรวจสำเนาก่อนหน้า','data-previous','btn secondary') : '<p class="muted">ยังไม่มีสำเนาก่อนแทนที่</p>'}
      ${snapshot.previous ? button('ดาวน์โหลดสำเนาก่อนหน้า','data-download-previous','btn quiet','download') : ''}
      ${ready ? button('คืนค่าข้อมูลจำลอง','reset','btn quiet','reset') : ''}
    </section></div>` +
    (preview && ready ? `<section id="data-preview" class="card" aria-labelledby="data-preview-heading">
      <h2 id="data-preview-heading" tabindex="-1">ตรวจข้อมูลก่อนกู้คืน</h2><p>${esc(preview.name)}</p>
      <p><strong>แทนที่ทั้งหมด ไม่รวมเข้าด้วยกัน</strong> ระบบเก็บข้อมูลปัจจุบันเป็นสำเนาก่อนหน้าเมื่อบันทึกสำเร็จ</p>
      ${comparison(snapshot.state,preview.state)}
      <div class="actions">${button('กู้คืนข้อมูลทั้งหมด','data-restore','btn primary')}
        ${button('สำรองข้อมูลปัจจุบัน','data-export','btn secondary','download')}${button('ยกเลิก','data-cancel','btn quiet')}</div>
    </section>` : '');
}

return { readBackupFile, dataCenter };
})();
const module20 = (() => {
const { activeRevision, mastery } = module4;
const { matchesQuestionScope, QUESTION_SKILLS, skillOf, UNCLASSIFIED_SKILL } = module5;



const CHANGE_GROUPS = [
  {id:'incorrect-correct',label:'ไม่ถูก → ถูก',tone:'teal'},
  {id:'correct-correct',label:'ถูก → ถูก',tone:'blue'},
  {id:'incorrect-incorrect',label:'ไม่ถูก → ยังไม่ถูก',tone:'neutral'},
  {id:'correct-incorrect',label:'ถูก → ไม่ถูก',tone:'amber'}
];

function eligibleQuestions(state,filters) {
  return state.questions.filter(question => {
    const revision = activeRevision(question);
    return revision?.status === 'approved' && matchesQuestionScope(revision,filters);
  });
}

function masteryBySkill(state,studentIds,filters = {}) {
  const eligible = eligibleQuestions(state,filters);
  return [...QUESTION_SKILLS,UNCLASSIFIED_SKILL].flatMap(skill => {
    if (filters.skillLevel && filters.skillLevel !== skill.id) return [];
    const questions = eligible.filter(item => skillOf(activeRevision(item)) === skill.id);
    if (skill.id === UNCLASSIFIED_SKILL.id && !questions.length && !filters.skillLevel) return [];
    const {correct,assessed,available,percent} = mastery({...state,questions},studentIds);
    return [{...skill,correct,assessed,available,mastery:percent,coverage:available ? assessed / available * 100 : null}];
  });
}

function repeatProgress(state,studentIds,filters = {}) {
  const ids = new Set(studentIds);
  const current = new Map(eligibleQuestions(state,filters).map(question => [question.id,activeRevision(question)]));
  const pairs = new Map();
  for (const attempt of state.attempts) {
    if (attempt.dataOrigin !== 'DEMO_INTERACTION' || !ids.has(attempt.studentId)
      || current.get(attempt.questionId)?.id !== attempt.revisionId) continue;
    const key = JSON.stringify([attempt.studentId,attempt.questionId,attempt.revisionId]);
    const pair = pairs.get(key);
    if (!pair) pairs.set(key,{first:attempt,last:attempt,count:1});
    else {
      if (attempt.order < pair.first.order) pair.first = attempt;
      if (attempt.order > pair.last.order) pair.last = attempt;
      pair.count++;
    }
  }
  const cases = [];
  for (const {first,last,count} of pairs.values()) {
    if (count < 2) continue;
    const revision = current.get(first.questionId);
    const result = correct => correct ? 'correct' : 'incorrect';
    cases.push({
      studentId:first.studentId,questionId:first.questionId,revisionId:revision.id,
      clo:revision.clo,skillLevel:skillOf(revision),title:revision.title,
      firstCorrect:first.correct,lastCorrect:last.correct,lastOrder:last.order,
      transition:result(first.correct) + '-' + result(last.correct)
    });
  }
  cases.sort((a,b) => b.lastOrder - a.lastOrder);
  const firstCorrect = cases.filter(item => item.firstCorrect).length;
  const latestCorrect = cases.filter(item => item.lastCorrect).length;
  const difference = latestCorrect - firstCorrect;
  return {
    count:cases.length,firstCorrect,latestCorrect,difference,percentagePoints:cases.length >= 3 ? difference / cases.length * 100 : null,
    groups:CHANGE_GROUPS.map(group => ({...group,items:cases.filter(item => item.transition === group.id)}))
  };
}

function suggestedRetry(state,studentId,filters = {}) {
  const eligible = new Map(eligibleQuestions(state,filters).map(question => [question.id,question.activeRevisionId]));
  let recent;
  for (const attempt of state.attempts) {
    if (attempt.studentId !== studentId || eligible.get(attempt.questionId) !== attempt.revisionId) continue;
    const interacted = attempt.dataOrigin === 'DEMO_INTERACTION';
    const previousInteraction = recent?.dataOrigin === 'DEMO_INTERACTION';
    if (!recent || (interacted && !previousInteraction) ||
      (interacted === previousInteraction && attempt.order > recent.order)) recent = attempt;
  }
  return recent?.questionId ?? null;
}

return { CHANGE_GROUPS, masteryBySkill, repeatProgress, suggestedRetry };
})();
const module19 = (() => {
const { CLOS, DEMO_STUDENT } = module3;
const { QUESTION_SKILLS, UNCLASSIFIED_SKILL, skillInfo, skillLabel, skillOf } = module5;
const { masteryBySkill, repeatProgress, suggestedRetry } = module20;
const { badge, button, cloChip, esc, pct } = module17;





const skillShortcut = () => button('ดูระดับและการฝึกซ้ำ','jump-to-skills','btn secondary','down');

const skillTag = revision => badge(skillLabel(skillOf(revision)),skillInfo(skillOf(revision)).tone);

function skillOptions(selected,{empty = 'เลือกระดับโจทย์',unclassified = false} = {}) {
  const options = unclassified ? [...QUESTION_SKILLS,UNCLASSIFIED_SKILL] : QUESTION_SKILLS;
  return `<option value="">${esc(empty)}</option>${options.map(skill =>
    `<option value="${skill.id}"${skill.id === selected ? ' selected' : ''}>${esc(skillLabel(skill.id))}</option>`).join('')}`;
}

function skillRows(rows,unit) {
  return `<ul class="skill-metrics">${rows.map(row => `<li>
    <h3><span class="badge ${row.tone}">${esc(skillLabel(row.id))}</span></h3>
    ${!row.available ? '<p class="muted">ยังไม่มีข้อสอบที่อนุมัติระดับนี้</p>' : `<dl><div><dt>คะแนนความเข้าใจ</dt><dd><strong>${pct(row.mastery)}</strong><small>ถูกล่าสุด ${row.correct}/${row.assessed} ${unit}</small></dd></div>
    <div><dt>ความครอบคลุม</dt><dd><strong>${pct(row.coverage,'ไม่มีข้อสอบ')}</strong><small>ประเมิน ${row.assessed}/${row.available} ${unit}</small></dd></div></dl>`}
  </li>`).join('')}</ul>`;
}

function changes(state,ids,context,filters,candidate,assessed) {
  const report = repeatProgress(state,ids,filters);
  if (!report.count) {
    let hint;
    if (context === 'student') {
      hint = candidate ? 'ลองใน 1 นาที · กดฝึกซ้ำหนึ่งข้อด้านบน ส่งคำตอบ แล้วกดฝึกข้อนี้อีกครั้ง'
        : 'เริ่มจากฝึกตามตัวกรอง แล้วกดฝึกข้อนี้อีกครั้งจากผลชุด';
    } else if (context === 'cohort') {
      hint = assessed ? 'คู่เปรียบเทียบปรากฏเมื่อผู้เรียนคนเดิมส่งข้อเดิมในฉบับปัจจุบันอย่างน้อยสองครั้ง'
        : 'ให้ผู้เรียนเริ่มฝึกตามตัวกรองก่อน แล้วฝึกข้อเดิมอีกครั้งเพื่อเก็บคู่เปรียบเทียบ';
    } else if (ids[0] === DEMO_STUDENT) {
      hint = candidate ? 'สลับเป็นนักศึกษา เปิดผลการเรียน แล้วใช้ทางลัดฝึกซ้ำหนึ่งข้อ'
        : 'สลับเป็นนักศึกษา เปิดผลการเรียน แล้วฝึกตามตัวกรองก่อนลองข้อเดิมจากผลชุด';
    } else {
      hint = 'ผู้เรียนคนนี้เป็นข้อมูลตัวอย่าง การฝึกในเดโมใช้โปรไฟล์ S01';
    }
    return `<div class="repeat-empty"><strong>ยังไม่มีข้อมูลเปรียบเทียบ</strong><p>${hint}</p></div>`;
  }
  const delta = report.difference;
  const sign = delta > 0 ? '+' : '';
  const unit = context === 'cohort' ? 'คู่ผู้เรียน–ข้อสอบ' : 'ข้อ';
  const change = report.percentagePoints === null
    ? (delta > 0 ? 'ถูกเพิ่มขึ้น ' + delta + ' ' + unit : delta < 0 ? 'ถูกน้อยลง ' + Math.abs(delta) + ' ' + unit : 'จำนวนข้อที่ตอบถูกเท่าเดิม')
    : sign + report.percentagePoints.toFixed(1) + ' จุดเปอร์เซ็นต์';
  return `<div class="repeat-summary"><dl>
    <div><dt>ถูกครั้งแรก</dt><dd>${report.firstCorrect}/${report.count}</dd></div>
    <div><dt>ถูกครั้งล่าสุด</dt><dd>${report.latestCorrect}/${report.count}</dd></div>
    <div><dt>ผลต่างใน ${report.count} ${unit}ที่เทียบได้</dt><dd>${change}</dd></div></dl>
    <p class="muted">${report.count < 3 ? 'แสดงการเปลี่ยนแปลงรายข้อ ข้อมูลยังน้อยสำหรับดูแนวโน้ม' : 'ใช้เพื่อทบทวนข้อที่ฝึกซ้ำในเดโม ผลนี้ไม่ใช้สรุปผลสัมฤทธิ์'}</p></div>
    <div class="repeat-groups">${report.groups.map(group => group.items.length
      ? `<details${report.count < 3 ? ' open' : ''}><summary>${badge(group.label,group.tone)} <strong>${group.items.length} ${unit}</strong></summary>
      <ul>${group.items.map(item => `<li><span>${context === 'cohort' ? esc(item.studentId) + ' · ' : ''}<strong>${esc(item.questionId)}</strong> ${esc(item.title)}</span>
        <span class="question-meta">${cloChip(item.clo)}${badge(skillLabel(item.skillLevel),skillInfo(item.skillLevel).tone)}</span></li>`).join('')}</ul></details>`
      : `<div class="repeat-zero">${badge(group.label,group.tone)} <span>0</span></div>`).join('')}</div>`;
}

function skillPanelResults(state,ids,context,filters) {
  const isStudent = context === 'student';
  const unit = context === 'cohort' ? 'คู่ผู้เรียน–ข้อสอบ' : 'ข้อ';
  const rows = masteryBySkill(state,ids,filters);
  const count = rows.reduce((total,row) => total + row.available,0);
  const candidate = context !== 'cohort' && ids[0] === DEMO_STUDENT && count > 0 && suggestedRetry(state,ids[0],filters);
  const assessed = rows.reduce((total,row) => total + row.assessed,0);
  return `<section aria-labelledby="skill-score-heading"><h3 id="skill-score-heading">ผลแยกตามระดับโจทย์</h3>
    ${count ? skillRows(rows,unit) : '<p class="notice skill-empty">ยังไม่มีข้อสอบที่อนุมัติสำหรับตัวกรองนี้ ลองเลือกทุกระดับหรือเปลี่ยน CLO</p>'}
    ${isStudent ? `<div class="actions skill-actions"><button type="submit" class="btn primary" form="skill-filter-form"${count ? '' : ' disabled'}>ฝึกตามตัวกรอง</button>
      ${count ? `<span class="muted">พร้อมฝึก ${count} ข้อ · ชุดละไม่เกิน 5 ข้อ</span>` : ''}</div>` : ''}</section>
    ${count ? `<section class="repeat-section" aria-labelledby="repeat-heading">
      <div class="card-head"><div><h3 id="repeat-heading">การเปลี่ยนแปลงจากการฝึกซ้ำ</h3><p>เทียบครั้งแรกกับครั้งล่าสุดที่ส่งเองในข้อฉบับเดียวกัน โดยไม่นับข้อมูลตั้งต้น</p></div>
      ${isStudent && candidate ? button('ฝึกซ้ำหนึ่งข้อ · ' + candidate,'retry-question','btn secondary','',candidate) : ''}</div>
      ${changes(state,ids,context,filters,candidate,assessed)}
    </section>` : ''}`;
}

function skillPanel(state,ids,context,filters = {}) {
  return `<section class="card skill-panel" aria-labelledby="skill-heading">
    <div class="card-head"><div><h2 id="skill-heading" tabindex="-1">ระดับโจทย์และพัฒนาการ</h2><p>ดูทักษะที่ข้อสอบประเมิน และดูผลจากคำตอบที่ส่งซ้ำแยกกัน</p></div></div>
    <details class="skill-guide"><summary>อ่านระดับโจทย์และคะแนนอย่างไร</summary>
      <p>ระดับเป็นกรอบสาธิตสำหรับทักษะที่โจทย์ประเมิน แต่ละ CLO มีได้ทุกระดับ ระดับโจทย์แยกจากคะแนนของผู้เรียน และไม่ได้วัดความยากของข้อสอบ</p>
      <ul>${QUESTION_SKILLS.map(skill => `<li><strong>${esc(skillLabel(skill.id))}</strong> · ${esc(skill.description)}</li>`).join('')}</ul>
      <p>คะแนนและความครอบคลุมใช้คำตอบล่าสุดรวมข้อมูลตัวอย่าง ข้อที่ยังไม่จัดระดับยังนับในคะแนนรวม ส่วนการฝึกซ้ำเทียบคำตอบที่ส่งเองอย่างน้อยสองครั้งในข้อสอบฉบับปัจจุบัน ผลนี้ใช้ทบทวนการฝึกและยังไม่ยืนยันสมรรถนะถาวร</p>
    </details>
    <form id="skill-filter-form" class="skill-filters" data-form="skill-practice">
      <label class="field">ผลลัพธ์การเรียนรู้<select id="skill-clo" name="clo"><option value="">ทุก CLO</option>
      ${CLOS.map(clo => `<option value="${clo.id}"${filters.clo === clo.id ? ' selected' : ''}>${esc(clo.id + ' · ' + clo.name)}</option>`).join('')}</select></label>
      <label class="field">ระดับของโจทย์<select id="skill-filter" name="skillLevel">${skillOptions(filters.skillLevel,{empty:'ทุกระดับ',unclassified:true})}</select></label>
      ${button('ล้างตัวกรอง','clear-skill-filters','btn quiet')}
      <p class="form-error" data-error role="alert" tabindex="-1"></p>
    </form>
    <p id="skill-update" class="sr-only" role="status" aria-atomic="true"></p>
    <div id="skill-results">${skillPanelResults(state,ids,context,filters)}</div>
  </section>`;
}

return { skillShortcut, skillTag, skillOptions, skillPanelResults, skillPanel };
})();
const module18 = (() => {
const { CLOS, studentName } = module3;
const { activeRevision, latestAttempts } = module4;
const { matchesQuestionScope } = module5;
const { findPlan } = module16;
const { skillOptions, skillTag } = module19;
const { analysisNav, button, cloChip, esc, heading, icon, letter, pct, routeLink } = module17;







const itemFilters = () => ({search:'',clo:'',skillLevel:'',person:'',missed:''});
const itemScope = (state,filters) => state.students.filter(person => !filters.person || person.id === filters.person);

function itemEvidence(state,ids) {
  const attempts = new Map();
  for (const answer of latestAttempts(state,ids).values()) {
    const list = attempts.get(answer.questionId) ?? [];
    list.push(answer);
    attempts.set(answer.questionId,list);
  }
  return state.questions.flatMap(question => {
    const revision = activeRevision(question);
    if (revision?.status !== 'approved') return [];
    const list = attempts.get(question.id) ?? [];
    const choices = revision.choices.map((_,index) => list.filter(answer => answer.answer === index).length);
    const correct = list.filter(answer => answer.correct).length;
    return [{id:question.id,revision,choices,correct,assessed:list.length,available:ids.length,missed:list.length - correct,
      seed:list.filter(item => item.dataOrigin === 'SEED').length}];
  });
}

function filteredItems(state,filters) {
  const query = filters.search.trim().toLowerCase();
  return itemEvidence(state,itemScope(state,filters).map(person => person.id))
    .filter(item => matchesQuestionScope(item.revision,filters) && (!filters.missed || item.missed > 0) &&
      [item.id,item.revision.id,item.revision.title,item.revision.stem].some(value => value.toLowerCase().includes(query)))
    .sort((a,b) => b.missed - a.missed || Number(b.assessed > 0) - Number(a.assessed > 0) ||
      a.id.localeCompare(b.id,'en',{numeric:true}));
}

function optionReport(choices,counts,total,key) {
  return `<ol class="item-options">${choices.map((choice,i) => {
    const share = total ? counts[i] / total * 100 : null;
    return `<li><p><strong>${letter(i)}.</strong> ${esc(choice)}${i === key ? ' <strong class="item-key">' + icon('check',16) + ' เฉลย</strong>' : ''}</p>
      <p class="item-share">เลือก ${counts[i]} คน${share === null ? '' : ' · ' + pct(share)}</p>
      <div class="outcome-track" aria-hidden="true"><span class="${i === key ? 'teal' : 'blue'}" style="width:${share ?? 0}%"></span></div></li>`;
  }).join('')}</ol>`;
}

function itemOutcome(item,individual) {
  const {correct,assessed,available} = item;
  if (individual) {
    const label = !assessed ? 'ยังไม่ประเมิน' : correct ? 'ตอบถูก' : 'ยังไม่ถูก';
    const tone = !assessed ? 'unassessed' : correct ? 'correct' : 'missed';
    return `<span class="item-status ${tone}">${label}</span>`;
  }
  if (!available) return '<span class="item-status unassessed">ยังไม่ประเมิน</span>';
  const parts = [
    {label:'ตอบถูก',tone:'correct',count:correct},
    {label:'ยังไม่ถูก',tone:'missed',count:assessed - correct},
    {label:'ยังไม่ประเมิน',tone:'unassessed',count:available - assessed}
  ];
  const labels = assessed ? parts : parts.slice(-1);
  return `<span class="item-outcome">
    <span class="item-outcome-labels">${labels.map(part =>
      `<span><i class="${part.tone}" aria-hidden="true"></i>${part.label} ${part.count} คน</span>`).join(' ')}</span>
    <span class="item-distribution" aria-hidden="true">${parts.filter(part => part.count > 0).map(part =>
      `<span class="${part.tone}" style="flex-grow:${part.count}"></span>`).join('')}</span>
  </span>`;
}

const option = (id,text,value) => `<option value="${esc(id)}"${id === value ? ' selected' : ''}>${esc(text)}</option>`;

function itemCard(state,item,filters) {
  const {id,revision,assessed,correct,available,missed,seed,choices} = item;
  const plan = revision.planLink && findPlan(state,revision.planLink.planId);
  const frequent = choices.reduce((best,count,index) => index !== revision.answer && count > (choices[best] ?? 0) ? index : best,-1);
  const next = !assessed ? 'ลองเก็บคำตอบเพื่อดูว่าควรทบทวนส่วนใด'
    : missed ? `ชวนผู้เรียนอธิบายเหตุผลที่เลือกข้อ ${letter(frequent)} แล้วเทียบกับเงื่อนไขของโจทย์`
    : 'ลองเปลี่ยนเงื่อนไขแล้วให้ผู้เรียนอธิบายว่าคำตอบจะเปลี่ยนหรือไม่';
  const unit = filters.person ? 'ข้อ' : 'คน';
  return `<details class="item-card card"><summary class="item-summary">
    <span class="item-expand">${icon('chevron',17)}</span>
    <span class="item-heading"><strong>${esc(revision.title)}</strong>
      <span class="question-meta">${cloChip(revision.clo)}${skillTag(revision)}<small>${esc(revision.id)}</small></span></span>
    ${itemOutcome(item,Boolean(filters.person))}
    </summary><div class="item-body">
    <p class="item-detail-metrics">${assessed ? `ความเข้าใจ ${pct(correct / assessed * 100)} · ตอบถูก ${correct}/${assessed} ${unit} · ` : ''}ประเมินแล้ว ${assessed}/${available} ${unit}</p>
    <p>${revision.dataOrigin === 'SEED' ? 'ข้อสอบตัวอย่างตั้งต้น' : 'ข้อสอบที่เพิ่มหรือแก้ในเดโม'} · คำตอบล่าสุดจากข้อมูลตั้งต้น ${seed} และจากการทดลอง ${assessed - seed}</p>
    <p class="question-stem">${esc(revision.stem)}</p>${optionReport(revision.choices,choices,assessed,revision.answer)}
    <p><strong>เหตุผล</strong> ${esc(revision.rationale)}</p><p><strong>ชวนทบทวน</strong> ${next}</p>
    <div class="actions">${button('ดูในคลังข้อสอบ','item-bank','btn quiet','book',id)}
      ${filters.person ? routeLink('faculty','learners/' + encodeURIComponent(filters.person),'ดูผลผู้เรียน','btn quiet') : ''}
      ${plan ? routeLink('faculty','plan/' + encodeURIComponent(plan.id) + '/questions','ดูแผนที่เกี่ยวข้อง','btn quiet') : ''}
      ${button('ใช้ข้อนี้สร้างห้อง','item-room','btn secondary','',id + ':' + revision.id)}</div></div></details>`;
}

function itemResults(state,filters) {
  const rows = filteredItems(state,filters);
  return `<p class="results-count" role="status">พบ ${rows.length} ข้อ</p>` +
    (rows.length ? rows.map(item => itemCard(state,item,filters)).join('') : '<p>ไม่พบข้อที่ตรงกับตัวกรอง ลองเปลี่ยนคำค้นหรือตัวเลือก</p>');
}

function facultyItems(state,filters) {
  return heading('วิเคราะห์รายข้อ','ใช้คำตอบล่าสุดที่ส่งในข้อสอบฉบับอนุมัติปัจจุบัน ข้อมูลตั้งต้นมาจากตัวอย่างจำลอง',
    button('ส่งออก CSV รายข้อ','item-csv','btn secondary','download') + button('พิมพ์ / บันทึก PDF','print-report','btn secondary')) +
    analysisNav('items') + `<div class="item-filters">
      <label class="field">ค้นข้อสอบ<input id="item-search" type="search" maxlength="150" value="${esc(filters.search)}"></label>
      <label class="field">ผลลัพธ์การเรียนรู้<select id="item-clo">${option('','ทุก CLO',filters.clo)}${CLOS.map(clo => option(clo.id,clo.id,filters.clo)).join('')}</select></label>
      <label class="field">ระดับโจทย์<select id="item-skill">${skillOptions(filters.skillLevel,{empty:'ทุกระดับ',unclassified:true})}</select></label>
      <label class="field">ผู้เรียน<select id="item-person">${option('','รวมทั้งกลุ่ม',filters.person)}${state.students.map(person =>
        option(person.id,person.id + ' · ' + studentName(person),filters.person)).join('')}</select></label>
      <label class="field">ผลล่าสุด<select id="item-missed">${option('','ทุกข้อ',filters.missed)}${option('yes','ยังตอบพลาด',filters.missed)}</select></label>
    </div><div id="item-results">${itemResults(state,filters)}</div>`;
}

function itemsCsv(rows,filters) {
  const header = ['question_id','revision_id','clo','skill_level','scope','correct','assessed','eligible','missed',
    'seed_latest','trial_latest','choice_a','choice_b','choice_c','choice_d','choice_e'];
  const cell = value => '"' + String(value ?? '').replace(/^[\s]*[=+@-]/,'\'$&').replaceAll('"','""') + '"';
  return '\ufeff' + [header,...rows.map(item => [
    item.id,item.revision.id,item.revision.clo,item.revision.skillLevel || 'unclassified',filters.person || 'GROUP',
    item.correct,item.assessed,item.available,item.missed,item.seed,item.assessed - item.seed,...item.choices
  ])].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
}

return { itemFilters, itemScope, itemEvidence, filteredItems, optionReport, itemOutcome, itemResults, facultyItems, itemsCsv };
})();
const module22 = (() => {
const { CLOS } = module3;
const { activeRevision, mastery } = module4;
const { QUESTION_SKILLS, skillLabel } = module5;
const { findPlan } = module16;
const { questionSnapshot } = module8;
const { masteryBySkill, repeatProgress } = module20;







function projectRoom(book,players) {
  const questions = book.questions.map(item => ({
    id:item.questionId,activeRevisionId:item.revisionId,revisions:[{...item,id:item.revisionId,status:'approved'}]
  }));
  const attempts = [];
  const latestActions = [];
  for (const player of players) {
    const latest = new Map();
    let order = 0;
    for (const round of player.rounds) {
      for (const event of round.answers) {
        const item = book.questions[event.position];
        latest.set(item.questionId,event.choice);
        if (event.choice !== null) attempts.push({
          studentId:player.playerId,questionId:item.questionId,revisionId:item.revisionId,
          answer:event.choice,correct:event.choice === item.answer,order:++order,dataOrigin:'DEMO_INTERACTION'
        });
      }
    }
    for (const [questionId,choice] of latest) latestActions.push({questionId,choice});
  }
  return {questions,attempts,latestActions};
}

function roomReport(book,players) {
  const ids = players.map(player => player.playerId);
  const data = projectRoom(book,players);
  const stats = mastery(data,ids);
  const stateCounts = (questionIds,available,assessed) => {
    const observed = data.latestActions.filter(item => questionIds.has(item.questionId));
    return {
      unanswered:available - observed.length,
      skipped:observed.filter(item => item.choice === null).length,
      unassessed:available - assessed
    };
  };
  const allIds = new Set(book.questions.map(item => item.questionId));
  const latestByQuestion = new Map(book.questions.map(item => [item.questionId,new Map()]));
  for (const attempt of data.attempts) {
    latestByQuestion.get(attempt.questionId).set(attempt.studentId,attempt);
  }
  const questions = book.questions.map((item,index) => {
    const latest = latestByQuestion.get(item.questionId);
    const choices = [...latest.values()];
    const correct = choices.filter(item => item.correct).length;
    const choiceCounts = item.choices.map((_,index) => choices.filter(answer => answer.answer === index).length);
    const latestMissed = data.latestActions.filter(action => action.questionId === item.questionId &&
      action.choice !== null && action.choice !== item.answer).length;
    return {
      ...item,number:index + 1,correct,choiceCounts,latestMissed,assessed:latest.size,available:ids.length,
      ...stateCounts(new Set([item.questionId]),ids.length,latest.size)
    };
  });
  const priority = questions.filter(item => item.correct < item.assessed || item.unassessed > 0 || item.skipped > 0)
    .sort((a,b) => {
      const gap = item => item.assessed ? 1 - item.correct / item.assessed : -1;
      return gap(b) - gap(a) || a.number - b.number;
    });
  return {
    ...stats,...stateCounts(allIds,stats.available,stats.assessed),
    bySkill:masteryBySkill(data,ids),repeat:repeatProgress(data,ids),questions,priority,
    submittedAnswers:data.attempts.length
  };
}

const cell = value => '"' + String(value ?? '').replaceAll('"','""') + '"';
const numeric = value => value === null ? '' : value.toFixed(1);

function roomCsv(book,players) {
  const headers = ['row_type','room_id','checksum','player_id','segment','segment_id','question_id','revision_id',
    'correct_count','assessed_count','eligible_count','mastery_pct','coverage_pct','unanswered_count','latest_skip_count',
    'unassessed_count','repeat_count','correct_first','correct_latest','change_pp'];
  const lines = [headers.map(cell).join(',')];
  const write = (kind,id,segment,segmentId,metric,change,item) => {
    lines.push([
      kind,book.roomId,book.checksum,id,segment,segmentId,item?.questionId,item?.revisionId,
      metric.correct,metric.assessed,metric.available,
      numeric(metric.assessed ? metric.correct / metric.assessed * 100 : null),
      numeric(metric.available ? metric.assessed / metric.available * 100 : null),
      metric.unanswered,metric.skipped,metric.available - metric.assessed,
      change?.count,change?.firstCorrect,change?.latestCorrect,numeric(change?.percentagePoints ?? null)
    ].map(cell).join(','));
  };
  function append(kind,id,people) {
    const report = roomReport(book,people);
    write(kind,id,'OVERALL','',report,report.repeat);
    for (const item of report.byClo) write(kind,id,'CLO',item.id,item);
    for (const item of report.bySkill) write(kind,id,'SKILL',item.id,item);
    for (const item of report.questions) write(kind,id,'QUESTION',item.number,item,null,item);
  }
  append('ROOM','',players);
  for (const player of [...players].sort((a,b) => a.playerId.localeCompare(b.playerId))) append('PLAYER',player.playerId,[player]);
  return '\ufeff' + lines.join('\r\n') + '\r\n';
}

function roomDistribution(book) {
  return {
    clos:CLOS.map(clo => ({name:clo.id,count:book.questions.filter(item => item.clo === clo.id).length})).filter(item => item.count),
    skills:[...QUESTION_SKILLS.map(skill => skill.id),'unclassified'].map(id => ({
      name:skillLabel(id),count:book.questions.filter(item => item.skillLevel === id).length
    })).filter(item => item.count)
  };
}

const practiceByClo = {
  'CLO 1':'ให้วาดลูกศรเชื่อมเหตุและผลในแบบจำลอง แล้วลองอธิบายว่าเมื่อเปลี่ยนเงื่อนไขหนึ่ง ผลจะเปลี่ยนอย่างไร',
  'CLO 2':'ให้เรียงเหตุการณ์หรือจัดข้อมูลเป็นหลักฐานสนับสนุนและหลักฐานคัดค้าน แล้วเลือกข้อมูลที่ต้องหาเพิ่ม',
  'CLO 3':'ให้ทำตารางเทียบทางเลือกกับเกณฑ์ แล้วอธิบายว่าหากเปลี่ยนข้อจำกัดหนึ่ง จะยังเลือกแบบเดิมหรือไม่'
};

function matchingRoomPlan(state,item) {
  const question = state?.questions.find(entry => entry.id === item.questionId);
  const revision = question && activeRevision(question);
  const link = revision?.planLink;
  const exact = revision?.status === 'approved' && revision.id === item.revisionId &&
    JSON.stringify(questionSnapshot(question.id,revision)) === JSON.stringify(item);
  const plan = exact && link?.aligned && findPlan(state,link.planId);
  const topic = plan && plan.topics.find(entry => entry.id === link.topicId && entry.clo === item.clo);
  return topic ? {id:plan.id,title:plan.title,topic:topic.title,activities:topic.activities} : null;
}

function roomNextStep(state,book,report,received) {
  if (!received) return {kind:'collect',message:'ยังไม่มีผลที่ส่งกลับ ชวนผู้เรียนส่งไฟล์ผลก่อนเลือกข้อทบทวน'};
  const missed = report.questions.filter(item => item.latestMissed > 0)
    .sort((a,b) => b.latestMissed - a.latestMissed || a.number - b.number)[0];
  const item = missed ?? report.questions.find(question => question.unassessed > 0 || question.skipped > 0);
  if (!item) return {kind:'extend',message:'ผลที่ส่งกลับครอบคลุมชุดแล้ว ลองเปลี่ยนเงื่อนไขในกรณีจำลองและให้ผู้เรียนอธิบายเหตุผลอีกครั้ง'};
  return {
    kind:missed ? 'review' : 'collect',item,
    plan:matchingRoomPlan(state,book.questions[item.number - 1]),
    message:missed ? practiceByClo[item.clo] + ' จากนั้นให้ฝึกข้อนี้ใหม่'
      : 'ชวนลองตอบข้อที่ยังข้ามหรือยังไม่มีคำตอบ แล้วเก็บเหตุผลประกอบก่อนวางแผนทบทวน'
  };
}

return { roomReport, roomCsv, roomDistribution, matchingRoomPlan, roomNextStep };
})();
const module21 = (() => {
const { COURSE, COURSE_CODE } = module3;
const { filteredItems, itemScope } = module18;
const { mastery } = module4;
const { skillLabel } = module5;
const { roomReport } = module22;
const { masteryBySkill, repeatProgress } = module20;
const { esc, pct } = module17;








const printedAt = new Intl.DateTimeFormat('th-TH',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Bangkok'});
const printButton = () => '<button class="btn secondary" data-action="print-report" type="button">พิมพ์ / บันทึก PDF</button>';

function statsTable(title,rows,unit) {
  return `<section><h2>${title}</h2><table><thead><tr><th scope="col">หัวข้อ</th><th scope="col">คะแนนความเข้าใจ</th><th scope="col">ความครอบคลุม</th></tr></thead><tbody>
    ${rows.map(row => `<tr><th scope="row">${esc(row.label ?? (row.id?.startsWith('CLO') ? row.id + ' · ' + row.name : skillLabel(row.id)))}</th>
      <td>${pct(row.percent ?? row.mastery ?? null)}${row.assessed ? ` · ${row.correct}/${row.assessed}` : ''}</td>
      <td>${row.assessed}/${row.available} ${unit}${row.available ? ' · ' + pct(row.assessed / row.available * 100) : ''}</td></tr>`).join('')}
    </tbody></table></section>`;
}

function reportPage({title,source,filter,stats,skills,repeat,rows,unit,now = new Date()}) {
  return `<article class="print-sheet"><header><h1>${esc(title)}</h1><p>${esc(COURSE_CODE)} · ${esc(COURSE)} · ${esc(printedAt.format(now))} น. (กรุงเทพฯ)</p>
    <p>${esc(source)}</p>${filter ? `<p>${esc(filter)}</p>` : ''}
    <p><strong>รายงานจากข้อมูลสมมติสำหรับทดลองระบบ ยังไม่ผ่านการรับรองเพื่อใช้ตัดสินผลการเรียน</strong></p></header>
    ${statsTable('ผลรวม',[{...stats,label:'รวม'}],unit)}
    <p>จำนวนคำตอบที่ส่ง ${stats.attempts} ครั้ง · จำนวนครั้งรวมการตอบซ้ำ${unit === 'คู่' ? ' · หนึ่งคู่คือผู้เรียนหนึ่งคนกับข้อสอบหนึ่งข้อ' : ''}</p>
    ${statsTable('แยกตาม CLO',stats.byClo,unit)}
    ${statsTable('แยกตามระดับโจทย์',skills,unit)}
    <section><h2>การเปลี่ยนแปลงจากการฝึกซ้ำ</h2>${repeat.count ?
      `<p>ถูกครั้งแรก ${repeat.firstCorrect}/${repeat.count} · ถูกล่าสุด ${repeat.latestCorrect}/${repeat.count} ${unit}
      · ${repeat.percentagePoints === null ? 'ต่างกัน ' + repeat.difference + ' ' + unit : (repeat.difference > 0 ? '+' : '') + repeat.percentagePoints.toFixed(1) + ' จุดเปอร์เซ็นต์'}</p>`
      : '<p>ยังไม่มีข้อมูลเปรียบเทียบ</p>'}</section>
    <section><h2>${rows.all ? 'ผลรายข้อในตัวกรอง' : 'ข้อชวนทบทวน'}</h2>
    ${rows.items.length ? `<table><thead><tr><th scope="col">ข้อสอบ · ฉบับ</th><th scope="col">ถูกล่าสุด</th><th scope="col">ประเมินแล้ว</th></tr></thead><tbody>
      ${rows.items.map(row => `<tr><th scope="row">${esc(row.id)} · ${esc(row.title)}</th><td>${row.assessed ? row.correct + '/' + row.assessed : 'ยังไม่ประเมิน'}</td>
      <td>${row.assessed}/${row.available} ${unit}</td></tr>`).join('')}</tbody></table>` : '<p>ไม่มีข้อที่ตรงกับเงื่อนไข</p>'}
    </section></article>`;
}

function demoPrint(state,{page,person,filters,skillScope = {},now}) {
  const itemPage = page === 'items';
  const people = filters ? itemScope(state,filters) : state.students.filter(student => !person || student.id === person);
  const ids = people.map(student => student.id);
  const rows = filteredItems(state,filters ?? {search:'',clo:'',skillLevel:'',person:person ?? '',missed:''});
  const currentIds = new Map(rows.map(row => [row.id,row.revision.id]));
  const data = itemPage ? {...state,questions:state.questions.filter(question => currentIds.has(question.id)),
    attempts:state.attempts.filter(item => currentIds.get(item.questionId) === item.revisionId)} : state;
  const single = Boolean(person || filters?.person);
  const skillNote = [skillScope.clo,skillScope.skillLevel && skillLabel(skillScope.skillLevel)].filter(Boolean).join(' · ');
  return reportPage({title:itemPage ? 'วิเคราะห์รายข้อ' : single ? 'รายงานผลรายบุคคล' : page === 'overview' ? 'ภาพรวมอาจารย์' : 'วิเคราะห์ราย CLO',
    source:single ? 'เดโม · ผู้เรียนจำลอง ' + ids[0] : 'เดโม S01–S10 · รวมผู้เรียนจำลอง',
    filter:filters ? `คำค้น ${filters.search || 'ทั้งหมด'} · ${filters.clo || 'ทุก CLO'} · ${filters.skillLevel ? skillLabel(filters.skillLevel) : 'ทุกระดับ'} · ${filters.missed ? 'ยังตอบพลาด' : 'ทุกข้อ'} · ${rows.length} ข้อ`
      : 'ข้อสอบฉบับอนุมัติปัจจุบัน · คะแนนจากคำตอบล่าสุด · เทียบการฝึกซ้ำเฉพาะการทดลอง' + (skillNote ? ' · ตัวกรองระดับและการฝึกซ้ำ ' + skillNote : ''),
    stats:mastery(data,ids),skills:masteryBySkill(data,ids,skillScope),repeat:repeatProgress(data,ids,skillScope),unit:single ? 'ข้อ' : 'คู่',now,
    rows:{all:itemPage,items:(itemPage ? rows : rows.filter(row => row.missed || !row.assessed).slice(0,6)).map(row =>
      ({...row,id:row.revision.id,title:row.revision.title}))}});
}

function roomPrint(room,scope,now) {
  const players = scope === 'group' ? room.submissions : room.submissions.filter(item => item.playerId === scope);
  const stats = roomReport(room.book,players);
  return reportPage({title:'รายงานห้องทดลอง',source:`${room.book.name} · ${room.book.roomId} · เฉพาะผลที่ส่งกลับ`,
    filter:`ชุดฝึก ${room.book.questions.length} ข้อ · ${scope === 'group' ? 'รวมผู้ส่งผล ' + players.length + ' คน' : 'รหัสผู้เล่น ' + scope}`,
    stats,skills:stats.bySkill,repeat:stats.repeat,unit:scope === 'group' ? 'คู่' : 'ข้อ',now,
    rows:{items:stats.priority.map(item => ({...item,id:item.revisionId}))}});
}

return { printButton, demoPrint, roomPrint };
})();
const module23 = (() => {
const { DEMO_STUDENT } = module3;
const { activeRevision, currentSession, latestAttempts, practiceItems } = module4;
const { button, cloChip, esc, icon } = module17;




const savedQuestions = state => state.savedQuestions ?? [];
const savedKey = ref => ref.questionId + ':' + ref.revisionId;
const savedStatus = (state,ref) => savedQuestions(state).some(item => savedKey(item) === savedKey(ref));

function toggleSavedQuestion(state,ref) {
  const question = state.questions.find(item => item.id === ref.questionId);
  if (!question?.revisions.some(item => item.id === ref.revisionId && ['approved','superseded'].includes(item.status)))
    throw Error('ไม่พบข้อสอบฉบับนี้');
  const list = state.savedQuestions ??= [];
  const index = list.findIndex(item => savedKey(item) === savedKey(ref));
  if (index >= 0) {
    list.splice(index,1);
    return false;
  }
  if (list.length >= 300) throw Error('บันทึกได้สูงสุด 300 ข้อ ลองนำข้อที่ไม่ใช้แล้วออกก่อน');
  list.push(ref);
  return true;
}

const savedLabel = saved => saved ? 'เลิกบันทึก' : 'บันทึกไว้ทบทวน';

function bookmarkButton(state,ref) {
  const marked = savedStatus(state,ref);
  return `<button type="button" class="btn quiet bookmark-btn" data-action="bookmark" data-id="${esc(savedKey(ref))}" aria-pressed="${marked}">${icon('bookmark',18)}<span>${savedLabel(marked)}</span></button>`;
}

function currentMisses(state) {
  const approved = new Set(state.questions.filter(question => activeRevision(question)?.status === 'approved').map(question => question.id));
  return [...latestAttempts(state,[DEMO_STUDENT]).values()].filter(item => !item.correct && approved.has(item.questionId))
    .sort((a,b) => b.order - a.order);
}

function nextPractice(state) {
  if (currentSession(state,DEMO_STUDENT)) return {kind:'resume'};
  const [miss] = currentMisses(state);
  if (miss) return {kind:'miss',ref:miss};
  const items = practiceItems(state,DEMO_STUDENT);
  const unassessed = items.some(item => item.prior === 'new');
  if (unassessed) return {kind:'coverage'};
  return {kind:items.length ? 'review' : 'empty'};
}

function savedList(state) {
  const latest = latestAttempts(state,[DEMO_STUDENT]);
  const list = savedQuestions(state);
  return `<h2 id="saved-heading" tabindex="-1">ข้อที่บันทึกไว้ <span class="muted">· ${list.length} ข้อ</span></h2>` +
    (!list.length ? '<p>กดบันทึกไว้ทบทวนขณะฝึกหรืออ่านคำอธิบาย แล้วกลับมาดูที่นี่ได้</p>' :
      `<ul class="saved-list">${[...list].reverse().map(ref => {
        const question = state.questions.find(item => item.id === ref.questionId);
        const revision = question.revisions.find(item => item.id === ref.revisionId);
        const current = question.activeRevisionId === ref.revisionId;
        const last = latest.get(DEMO_STUDENT + '/' + ref.questionId);
        const detail = !current ? 'มีฉบับใหม่ · เก็บฉบับนี้ไว้เป็นประวัติ'
          : last?.correct === false ? 'คำตอบล่าสุดยังไม่ถูก' : last ? 'ตอบถูกล่าสุด' : 'ยังไม่ประเมิน';
        return `<li><div>${cloChip(revision.clo)} <small>${esc(ref.revisionId)}</small><h3>${esc(revision.title)}</h3><p>${detail}</p></div>
          <div class="actions">${current ? button('ฝึกข้อนี้','retry-exact','btn secondary','arrow',savedKey(ref)) : ''}${bookmarkButton(state,ref)}</div></li>`;
      }).join('')}</ul>`);
}

function missedReview(state) {
  const rows = currentMisses(state);
  if (!rows.length) return '';
  return `<details class="start-guide card"><summary>ข้อที่ยังพลาดล่าสุด · ${rows.length} ข้อ</summary>
    <ul class="saved-list">${rows.map(ref => {
      const revision = state.questions.find(question => question.id === ref.questionId).revisions.find(item => item.id === ref.revisionId);
      return `<li><div>${cloChip(revision.clo)} <small>${esc(ref.revisionId)} · ${ref.dataOrigin === 'SEED' ? 'ตัวอย่าง' : 'ชุดที่คุณลองทำ'}</small><h3>${esc(revision.title)}</h3></div>
      ${button('ฝึกข้อนี้','retry-exact','btn secondary','arrow',savedKey(ref))}</li>`;
    }).join('')}</ul></details>`;
}

function gettingStarted(role) {
  const description = role === 'student'
    ? 'เริ่มด้วยข้อฝึกของอเล็กซ์ (S01) จากหน้าแรก ถ้าได้รับชุดจากอาจารย์ ให้กดเข้าห้องทดลองเพื่อเปิดลิงก์หรือไฟล์ ผลสองส่วนแยกกัน'
    : 'นำเข้าแผนการสอนแล้วตรวจร่างข้อสอบ เมื่ออนุมัติจึงเลือกข้อไปแจกจากห้องทดลอง และกลับมานำเข้าไฟล์ผลของผู้ที่ส่งกลับ';
  return `<details class="start-guide"><summary>เริ่มตรงไหนดี</summary><p>${description}</p></details>`;
}

return { savedQuestions, savedKey, savedStatus, toggleSavedQuestion, savedLabel, bookmarkButton, nextPractice, savedList, missedReview, gettingStarted };
})();
const module24 = (() => {
const { CLOS } = module3;
const { findRevision, mastery } = module4;
const { skillOf } = module5;




const VERSION = 'latest-active-revision-v1';
const columns = [
  'row_type', 'snapshot_id', 'calculation_version', 'student_id', 'clo', 'question_id', 'revision_id',
  'correct_option', 'status', 'active_revision', 'attempt_id', 'submission_seq', 'answer_option',
  'attempt_correct', 'data_origin', 'total_attempts', 'unique_questions_answered', 'assessed_count',
  'correct_count', 'eligible_count', 'mastery_pct', 'coverage_pct', 'gap_pct', 'assessment_status', 'question_skill_level'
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
  const attempts = state.attempts.map(item => {
    const revision = findRevision(state,item);
    return {...item,clo:revision?.clo,skillLevel:skillOf(revision).toUpperCase()};
  });
  for (const student of state.students) add('LEARNER', { student_id: student.id, data_origin:'SEED' });
  for (const question of state.questions) {
    for (const revision of question.revisions) add('QUESTION_REVISION', {
      clo: revision.clo, question_id: question.id, revision_id: revision.id,
      correct_option: option(revision.answer), status: revision.status.toUpperCase(),
      active_revision: active.has(revision.id), data_origin: revision.dataOrigin ?? 'DEMO_INTERACTION',
      question_skill_level:skillOf(revision).toUpperCase()
    });
  }
  for (const attempt of attempts) add('ATTEMPT', {
    student_id: attempt.studentId, clo: attempt.clo, question_id: attempt.questionId, revision_id: attempt.revisionId,
    active_revision: active.has(attempt.revisionId), attempt_id: attempt.id, submission_seq: attempt.order,
    answer_option: option(attempt.answer), attempt_correct: attempt.correct, data_origin: attempt.dataOrigin ?? 'DEMO_INTERACTION',
    question_skill_level:attempt.skillLevel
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
const module26 = (() => {
const { bookmarkButton } = module23;
const { skillTag } = module19;
const { DEMO_STUDENT, SIMULATION_NOTICE } = module3;
const { activeRevision, currentSession, findRevision, mastery, practiceItems, recommend, sessionStats } = module4;
const { badge, button, cardHead, cloChip, empty, esc, findClo, heading, icon, letter, pct, routeLink, subjectArt } = module17;






function practiceLabel(mode = 'daily', clo) {
  const name = findClo(clo)?.name;
  if (mode === 'retry') return 'ฝึกซ้ำหนึ่งข้อ';
  if (mode === 'level') return name ? 'ฝึกตามระดับ · ' + name : 'ฝึกตามระดับโจทย์';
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

function retryButton(state,ref) {
  const question = state.questions.find(item => item.id === ref.questionId);
  return question?.activeRevisionId === ref.revisionId && activeRevision(question)?.status === 'approved'
    ? button('ฝึกข้อนี้อีกครั้ง','retry-question','btn secondary','',ref.questionId) : '';
}

function historyAnswers(state,session,firstMiss = -1,showRetry = true) {
  const attempts = new Map(state.attempts.filter(item => item.sessionId === session.id).map(item => [item.id,item]));
  return session.items.map((ref,index) => {
    const revision = findRevision(state,ref);
    const attempt = attempts.get(session.responses[index]);
    if (!attempt && !session.skipped?.includes(index)) return '';
    const result = attempt ? badge(attempt.correct ? 'ตอบถูก' : 'ยังไม่ถูก',attempt.correct ? 'teal' : 'amber') : badge('ข้ามข้อนี้');
    return `<div class="history-answer"><div class="question-meta">${cloChip(revision.clo)}${skillTag(revision)}<span>ข้อ ${index + 1}</span>${result}</div>
      <p class="question-stem"${firstMiss === index ? ' tabindex="-1" data-first-missed' : ''}>${esc(revision.stem)}</p>
      ${attempt ? `<p><strong>คำตอบที่เลือก</strong> ${letter(attempt.answer)}. ${esc(revision.choices[attempt.answer])}</p>` : ''}
      <p><strong>คำตอบที่ถูก</strong> ${letter(revision.answer)}. ${esc(revision.choices[revision.answer])}</p><p>${esc(revision.rationale)}</p>${olderRevision(revision)}
      <div class="actions">${attempt && showRetry ? retryButton(state,ref) : ''}${bookmarkButton(state,ref)}</div></div>`;
  }).join('');
}

function resultView(state,closed) {
  const stats = mastery(state,[DEMO_STUDENT]);
  const score = sessionStats(state,closed);
  const next = recommend(state,DEMO_STUDENT);
  const total = closed.items.length;
  const completedAll = !closed.endedEarly && total > 0 && score.assessed === total;
  const isRetry = closed.mode === 'retry';
  const celebrated = completedAll && !isRetry;
  const title = completedAll ? (isRetry ? 'จบการฝึกซ้ำหนึ่งข้อแล้ว' : 'ส่งคำตอบครบทุกข้อแล้ว') : closed.endedEarly ? 'หยุดฝึกกลางชุด' : 'จบชุดฝึกแล้ว';
  const incorrect = new Set(state.attempts.filter(item => item.sessionId === closed.id && !item.correct).map(item => item.id));
  const firstMiss = closed.items.findIndex((_,index) => incorrect.has(closed.responses[index]));
  return `<section class="result-card${celebrated ? ' celebrated' : ''}"><div class="result-content">
    <h2>${title}</h2>
    ${completedAll ? (score.correct ? '<p>ขอบคุณที่ตั้งใจฝึกทีละข้อ</p>' : '<p>ลองอ่านคำอธิบายก่อนฝึกครั้งต่อไป</p>')
      : `<p>ส่งคำตอบ ${score.assessed}/${total} ข้อ${score.skipped ? ' · ข้าม ' + score.skipped + ' ข้อ' : ''}</p>`}
    <dl class="result-facts"><div><dt>ผลการฝึกชุดนี้</dt><dd>${score.assessed ? `<strong>${pct(score.percent)}</strong><span>ถูก ${score.correct}/${score.assessed} ข้อ</span>`
    : '<span>ยังไม่มีคำตอบสำหรับประเมินผล</span><strong>N/A</strong>'}</dd></div>
    <div><dt>คะแนนความเข้าใจ (Mastery)</dt><dd><strong>${pct(stats.percent)}</strong>${stats.assessed ? `<span>ถูกล่าสุด ${stats.correct}/${stats.assessed} ข้อ</span>` : ''}
    <small>นับคำตอบล่าสุดของแต่ละข้อที่ประเมินแล้วในฉบับปัจจุบัน</small></dd></div></dl>
    <p class="result-recommend">${next.forCoverage ? 'ลองข้อที่ยังไม่ได้ประเมินในหัวข้อ' : 'หัวข้อที่แนะนำให้ฝึกคือ'} <strong>${esc(next.name)}</strong></p>
    <div class="actions">${firstMiss === -1 ? '' : button('ทบทวนข้อที่พลาด','review-mistake','btn secondary','down')}${isRetry && score.assessed ? retryButton(state,closed.items[0]) : ''}${routeLink('student','mastery','ดูผลการเรียน','btn primary','arrow')}${routeLink('student','practice','กลับไปฝึกโจทย์')}</div></div>
    ${celebrated ? subjectArt('celebration','celebration-art') : ''}</section>
    <section class="summary-review">${cardHead('ทบทวนคำตอบชุดนี้')}${notice()}
    ${historyAnswers(state,closed,firstMiss,!isRetry) || '<p class="muted">ชุดนี้ยังไม่มีข้อที่ส่งคำตอบหรือข้ามไว้</p>'}</section>`;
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
      <div class="question-meta">${cloChip(revision.clo)}${skillTag(revision)}${priorBadge(first.prior)}</div></div>${subjectArt(findClo(revision.clo).art)}</div>
      <p class="question-stem">${esc(revision.stem)}</p>${bookmarkButton(state,first)}<form data-form="preview" data-revision="${esc(first.revisionId)}">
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
    <div class="practice-intro"><div><div class="question-meta">${cloChip(revision.clo)}${skillTag(revision)}${priorBadge(ref.prior)}</div>
    <h2 tabindex="-1" data-step>ข้อ ${session.index + 1} จาก ${session.items.length}</h2>
    <p class="muted">${progressText(session,session.items.length)}</p>${progressTrail(session,session.items.length)}</div>
    ${subjectArt(findClo(revision.clo).art)}</div>
    ${notice()}${olderRevision(revision)}<p id="live-stem" class="question-stem">${esc(revision.stem)}</p>
    ${bookmarkButton(state,ref)}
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
const module25 = (() => {
const { gettingStarted, missedReview, nextPractice, savedKey, savedList, savedQuestions } = module23;
const { skillPanel, skillShortcut } = module19;
const { CLOS, COURSE, COURSE_CODE, DEMO_STUDENT, THRESHOLDS, studentName } = module3;
const { currentSession, findRevision, mastery, practiceItems, recommend } = module4;
const { historyAnswers, practiceLabel, progressText, progressTrail, setScore } = module26;
const { badge, button, cardHead, cloChip, demoStudent, empty, esc, formatDate, heading, icon, masteryBadge, pct, routeLink, subjectArt } = module17;







const campusDay = new Intl.DateTimeFormat('en-CA', {
  year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Bangkok'
});

function dailyProgress(state,active,nextLength,now = new Date()) {
  const latest = (active?.mode === 'retry' ? null : active) ?? state.sessions.filter(session =>
    session.studentId === DEMO_STUDENT && session.mode !== 'retry' && Number.isFinite(Date.parse(session.completedAt))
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
  const suggestion = nextPractice(state);
  const ref = suggestion.ref;
  const practiceReason = ref
    ? `ชวนทบทวน ${ref.questionId} · ${findRevision(state,ref).title} ${ref.dataOrigin === 'SEED'
        ? 'จากประวัติตัวอย่าง ข้อนี้คุณยังไม่ได้ลองตอบเอง'
        : 'คำตอบล่าสุดของคุณยังไม่ถูก ลองอ่านเงื่อนไขอีกครั้ง'}`
    : {resume:'กลับไปทำชุดที่เปิดไว้ก่อน แล้วค่อยเลือกข้อใหม่',coverage:'ลองชุดวันนี้เพื่อเก็บข้อที่ยังไม่มีคำตอบในฉบับปัจจุบัน',
      review:'ลองทบทวนคำตอบเดิมเพื่อทวนเหตุผล',empty:'เมื่อมีข้อสอบที่อนุมัติแล้ว จะเริ่มฝึกได้จากหน้าแรก'}[suggestion.kind];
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
    <div class="actions hero-actions">${action}${routeLink('student','rooms','เข้าห้องทดลอง','btn secondary','book')}</div></div><div class="hero-visual"><span class="sky-spark" aria-hidden="true">✦</span>
    <img width="1706" height="922" src="./campus.webp" alt="นักศึกษาเภสัชศาสตร์กับนากใส่แว่นอ่านหนังสือในสวนมหาวิทยาลัย">
    </div></div></section>
    <section class="today-strip container" aria-labelledby="today-heading"><div><h2 id="today-heading">ก้าวเล็ก ๆ วันนี้</h2>
    <p>${progress}</p></div>${progressTrail(tally.session,tally.total)}</section>
    <section class="next-strip container" aria-labelledby="next-practice"><div>
    <h2 id="next-practice">ฝึกอะไรต่อดี</h2><p>${esc(practiceReason)}</p></div>
    ${ref ? button('ลองทบทวนอีกครั้ง','retry-exact','btn secondary','arrow',savedKey(ref))
      : suggestion.kind === 'review' ? button('เริ่มทบทวน','next-review','btn secondary','arrow') : ''}
    ${button('ข้อที่บันทึกไว้ · ' + savedQuestions(state).length + ' ข้อ','open-saved','btn quiet','bookmark')}</section>
    <div class="container">${gettingStarted('student')}</div>
    <section class="topic-section container" aria-labelledby="topics-heading"><div class="section-lead"><h2 id="topics-heading">เลือกหัวข้อที่อยากฝึก</h2>
    </div>${topicCards(stats,ref ? {id:findRevision(state,ref).clo} : {})}</section>
    <section class="dashboard-insights container" aria-label="ผลการเรียนโดยรวม">${overallCard(stats)}
    <div>${cardHead('ความเข้าใจราย CLO','',routeLink('student','mastery','ดูผลการเรียน','btn quiet','chevron'))}${outcomeBars(stats)}</div></section>`;
}

function studentJourney(state) {
  const sessions = state.sessions.filter(item => item.studentId === DEMO_STUDENT).reverse();
  const sampleSets = new Set(state.attempts.filter(item => item.dataOrigin === 'SEED').map(item => item.sessionId));
  return heading('เส้นทางการเรียนรู้','กลับไปทบทวนคำตอบ แล้วค่อย ๆ ต่อจากสิ่งที่เข้าใจแล้ว') +
    `<section id="saved-questions" class="card saved-panel" aria-labelledby="saved-heading">${savedList(state)}</section>${missedReview(state)}
    <section class="journey-review"><div>${cardHead('ทบทวนจากข้อที่เคยตอบ','เลือกได้จากข้อสอบฉบับปัจจุบันที่เคยลองทำ')}</div>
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

function studentMastery(state,skillFilters) {
  const stats = mastery(state,[DEMO_STUDENT]);
  const next = recommend(state,DEMO_STUDENT);
  return heading('ผลการเรียน','ดูภาพรวมของสิ่งที่เข้าใจและเลือกหัวข้อที่จะฝึกต่อ',skillShortcut()) +
    `<div class="mastery-grid">${overallCard(stats)}<section class="mastery-method">${cardHead('คะแนนนี้มาจากอะไร')}
    <p>นับคำตอบล่าสุดของแต่ละข้อในฉบับปัจจุบัน ความครอบคลุมบอกว่าประเมินไปกี่ข้อ ส่วนจำนวนครั้งรวมการตอบซ้ำและข้อสอบฉบับก่อนหน้า</p>
    <div class="legend">${badge('ต่ำกว่า ' + THRESHOLDS.developing + '% · ลองฝึกเพิ่ม','amber')}${badge(THRESHOLDS.developing + ' ถึงต่ำกว่า ' + THRESHOLDS.proficient + '% · กำลังพัฒนา','blue')}${badge(THRESHOLDS.proficient + '% ขึ้นไป · เข้าใจดี','teal')}</div>
    <p class="simulation-caption">เกณฑ์สำหรับข้อมูลจำลอง</p></section></div>
    <section class="mastery-subjects">${cardHead('ความเข้าใจราย CLO')}<div class="mastery-outcomes">${stats.byClo.map(clo => 
      `<article class="mastery-outcome surface-${clo.color}"><div class="outcome-cover">${subjectArt(clo.art)}<div><div class="topic-meta">
      ${cloChip(clo.id)}${clo.id === next.id ? badge(next.forCoverage ? 'ลองข้อที่ยังไม่เคยทำ' : 'แนะนำให้ฝึก','recommend') : ''}</div><h3>${esc(clo.name)}</h3></div></div>
      <div class="mastery-score"><strong class="metric">${pct(clo.percent,'—')}</strong>${masteryBadge(clo.percent)}</div>${outcomeTrack(clo)}
      <p>ตอบถูก ${clo.correct} / ${clo.assessed} · ประเมินแล้ว ${clo.assessed} / ${clo.available} ข้อ</p>
      ${button('ฝึกหัวข้อนี้','start-clo','btn secondary','arrow',clo.id)}</article>`).join('')}</div></section>` +
    skillPanel(state,[DEMO_STUDENT],'student',skillFilters);
}

return { dailyProgress, studentDashboard, studentJourney, studentMastery };
})();
const module27 = (() => {
const { printButton } = module21;
const { matchesQuestionScope } = module5;
const { skillOptions, skillPanel, skillShortcut, skillTag } = module19;
const { CLOS, COURSE, DEMO_STUDENT, studentName } = module3;
const { learnerHistory, mastery, recommend } = module4;
const { analysisNav, badge, button, cloChip, empty, esc, heading, icon, letter, pct, routeLink, subjectArt } = module17;







const HISTORY_PAGE_SIZE = 12;
const orderedStudents = state => [...state.students].sort((a,b) => a.id.localeCompare(b.id,'en',{numeric:true}));
const learnerLabel = student => studentName(student) + ' · ' + student.id;
const searchKey = text => text.trim().normalize('NFC').toLocaleLowerCase('th-TH');
const correctCount = stats => 'ถูกล่าสุด ' + stats.correct + '/' + stats.assessed + ' ข้อ';
const assessedCount = stats => 'ประเมินแล้ว ' + stats.assessed + '/' + stats.available + ' ข้อ';
const coverage = stats => pct(stats.available ? stats.assessed / stats.available * 100 : null,'ไม่มีข้อที่อนุมัติ');

function learnerRoster(state,search) {
  const query = searchKey(search);
  const students = orderedStudents(state).filter(student => searchKey(learnerLabel(student)).includes(query));
  return {
    count:'พบ ' + students.length + ' จาก ' + state.students.length + ' คน',
    html:students.length ? `<ul class="learner-roster">${students.map(student => {
      const stats = mastery(state,[student.id]);
      return `<li class="roster-row"><div class="roster-name"><span class="avatar">${icon('user',20)}</span>
        <div><strong>${esc(studentName(student))}</strong><small>${esc(student.id)}</small></div></div>
        <dl class="roster-stats"><div><dt>คะแนนความเข้าใจ</dt><dd><strong>${pct(stats.percent)}</strong><small>${correctCount(stats)}</small></dd></div>
        <div><dt>ความครอบคลุม</dt><dd><strong>${coverage(stats)}</strong><small>${assessedCount(stats)}</small></dd></div>
        <div><dt>ครั้งที่ส่ง</dt><dd><strong>${stats.attempts}</strong></dd></div></dl>
        <a class="btn secondary roster-link" href="#faculty/learners/${encodeURIComponent(student.id)}"
          aria-label="${esc('ดูผลของ ' + learnerLabel(student))}">ดูผล ${icon('chevron',16)}</a></li>`;
    }).join('')}</ul>` : empty('ไม่พบผู้เรียน','ลองค้นชื่อสมมติ รหัสผู้เรียน หรือล้างตัวกรอง')
  };
}

function facultyLearners(state,search) {
  const roster = learnerRoster(state,search);
  return heading('ผลรายบุคคล','ดูคำตอบและความก้าวหน้าของผู้เรียนจำลอง หน้าฝึกของนักศึกษาใช้รหัส ' + DEMO_STUDENT) +
    analysisNav('learners') + `<section class="card roster-card" aria-labelledby="roster-heading">
      <h2 id="roster-heading">รายชื่อผู้เรียนจำลอง</h2><div class="learner-controls">
      <label class="search-label"><span class="sr-only">ค้นหาผู้เรียนตามชื่อหรือรหัส</span>${icon('search',18)}
        <input id="learner-search" type="search" placeholder="ค้นชื่อหรือรหัส เช่น S01" value="${esc(search)}"></label>
      ${button('ล้างตัวกรอง','clear-learners','btn quiet')}</div>
      <p class="results-count" id="learner-count" role="status" aria-atomic="true">${roster.count}</p>
      <div id="learner-results">${roster.html}</div></section>`;
}

const standings = {
  current:['ล่าสุดที่ใช้คิดคะแนน','teal'],
  repeat:['คำตอบก่อนหน้าในฉบับเดียวกัน','neutral'],
  retired:['ข้อสอบฉบับเดิม · ไม่นับคะแนน','violet']
};

const submissionDate = new Intl.DateTimeFormat('th-TH',{
  day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Bangkok'
});

function submittedAt(value) {
  return Number.isFinite(Date.parse(value))
    ? `<time datetime="${esc(value)}">${submissionDate.format(new Date(value))} น.</time>` : 'ไม่ระบุวันที่';
}

function filteredAttempts(state,studentId,filters) {
  return learnerHistory(state,studentId).filter(({ attempt,revision,standing }) =>
    (filters.scope !== 'missed' || (standing === 'current' && !attempt.correct)) &&
    matchesQuestionScope(revision,filters) &&
    (!filters.origin || (attempt.dataOrigin ?? 'DEMO_INTERACTION') === filters.origin));
}

function attemptRows(rows,offset = 0) {
  return rows.slice(offset,offset + HISTORY_PAGE_SIZE).map(({ attempt,revision,standing },index) => {
    const seed = attempt.dataOrigin === 'SEED';
    return `<details class="learner-attempt" data-submission="${esc(attempt.id)}" data-standing="${standing}">
      <summary data-attempt-index="${index + offset}"><span class="attempt-body">
        <span class="attempt-meta">${cloChip(revision.clo)}${skillTag(revision)}<span>${esc(attempt.questionId)} · ฉบับ ${esc(revision.id)}</span></span>
        <strong class="attempt-title">${esc(revision.title)}</strong>
        <small class="attempt-date">${submittedAt(attempt.at)} · ${seed ? 'ตัวอย่างตั้งต้น' : 'กิจกรรมทดลอง'}</small>
        <span class="attempt-badges"><span class="badge ${attempt.correct ? 'teal' : 'amber'}">
          ${icon(attempt.correct ? 'check' : 'close',14)} ${attempt.correct ? 'ตอบถูก' : 'ตอบไม่ถูก'}</span>${badge(...standings[standing])}</span>
      </span><span class="attempt-disclosure">${icon('down',18)}</span></summary>
      <div class="attempt-explanation"><p class="question-stem">${esc(revision.stem)}</p>
        <dl><div><dt>คำตอบที่เลือก</dt><dd>${letter(attempt.answer)}. ${esc(revision.choices[attempt.answer])}</dd></div>
        <div><dt>เฉลย</dt><dd>${letter(revision.answer)}. ${esc(revision.choices[revision.answer])}</dd></div>
        <div><dt>คำอธิบายเมื่อส่งคำตอบ</dt><dd>${esc(revision.rationale)}</dd></div></dl></div></details>`;
  }).join('');
}

const attemptCount = (shown,total) => 'แสดง ' + Math.min(shown,total) + ' จาก ' + total + ' ครั้ง';
const noAttempts = total => total
  ? empty('ไม่พบคำตอบตามตัวกรอง','ลองเลือกดูคำตอบทั้งหมด หรือเปลี่ยนหัวข้อ ระดับโจทย์ หรือที่มาของข้อมูล')
  : empty('ยังไม่มีประวัติการส่งคำตอบ','เมื่อมีการส่งคำตอบจริงในชุดฝึก ประวัติจะแสดงที่นี่');

function historyPanel(state,student,filters,total) {
  const rows = filteredAttempts(state,student.id,filters);
  const option = (value,label,selected) => `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(label)}</option>`;
  return `<section class="card learner-history" aria-labelledby="attempt-heading">
    <div class="card-head"><div><h2 id="attempt-heading" tabindex="-1">ประวัติการตอบ</h2>
    <p>เปิดแต่ละข้อเพื่อดูโจทย์และเฉลยฉบับที่ใช้ตอนตอบ เรียงตามการส่งล่าสุดและแสดงเวลาไทย</p></div></div>
    <div class="attempt-filters"><label>รายการ<select id="attempt-scope">${option('all','คำตอบทั้งหมด',filters.scope)}
      ${option('missed','ข้อที่ยังตอบผิดล่าสุด',filters.scope)}</select></label>
    <label>หัวข้อ<select id="attempt-clo">${option('','ทุก CLO',filters.clo)}
      ${CLOS.map(clo => option(clo.id,clo.id,filters.clo)).join('')}</select></label>
    <label>ระดับโจทย์<select id="attempt-skill">${skillOptions(filters.skillLevel,{empty:'ทุกระดับ',unclassified:true})}</select></label>
    <label>ที่มา<select id="attempt-origin">${option('','ทุกกิจกรรม',filters.origin)}
      ${option('SEED','ตัวอย่างตั้งต้น',filters.origin)}${option('DEMO_INTERACTION','กิจกรรมทดลอง',filters.origin)}</select></label></div>
    <p class="results-count" id="attempt-count" role="status" aria-atomic="true">${attemptCount(HISTORY_PAGE_SIZE,rows.length)}</p>
    <div class="attempt-list" id="attempt-list">${rows.length ? attemptRows(rows) : noAttempts(total)}</div>
    <div class="attempt-more" id="attempt-more"${rows.length > HISTORY_PAGE_SIZE ? '' : ' hidden'}>
      ${button('แสดงคำตอบเพิ่ม','more-attempts','btn secondary','down')}</div></section>`;
}

function cloResult(clo) {
  return `<article class="mastery-outcome surface-${clo.color}"><div class="outcome-cover">${subjectArt(clo.art)}
    <div>${cloChip(clo.id)}<h3>${esc(clo.name)}</h3></div></div>
    <strong class="learner-clo-score">${pct(clo.percent)}</strong>
    <span class="outcome-track" aria-hidden="true"><span class="${clo.color}" style="width:${clo.percent ?? 0}%"></span></span>
    <p>${correctCount(clo)}</p><small>${assessedCount(clo)} · ${coverage(clo)}</small></article>`;
}

function facultyLearner(state,student,mode,filters,skillFilters) {
  const back = routeLink('faculty','learners','กลับรายชื่อผู้เรียน','btn quiet');
  const navigation = analysisNav('learners') + '<div class="learner-back">' + back + '</div>';
  if (!student) return navigation + heading('ไม่พบผู้เรียน') +
    `<div class="card">${empty('รหัสผู้เรียนไม่อยู่ในเดโมนี้','กลับไปเลือกรหัสจากรายชื่อผู้เรียนจำลอง')}</div>`;

  const stats = mastery(state,[student.id]);
  const next = recommend(state,student.id);
  const missed = filteredAttempts(state,student.id,{scope:'missed'}).length;
  const reason = next.available === 0 ? 'จะฝึกได้เมื่อมีข้อสอบอนุมัติในหัวข้อนี้'
    : next.percent === null ? 'หัวข้อนี้ยังไม่มีคำตอบที่ใช้ประเมิน'
    : next.forCoverage ? assessedCount(next) + ' ลองข้อที่ยังไม่ได้ประเมินเพื่อเพิ่มความครอบคลุม'
    : 'ตอบถูกล่าสุด ' + next.correct + ' จาก ' + next.assessed + ' ข้อที่ประเมินในหัวข้อนี้';
  const local = mode === 'ready' ? 'ผลฝึกเก็บในเบราว์เซอร์นี้เท่านั้น' : 'การเปลี่ยนแปลงรอบนี้อยู่ชั่วคราวในแท็บนี้';
  const picker = `<form class="learner-switch" data-form="switch-learner"><label>สลับผู้เรียน
    <select name="student" required>${orderedStudents(state).map(person =>
      `<option value="${esc(person.id)}"${person.id === student.id ? ' selected' : ''}>${esc(learnerLabel(person))}</option>`).join('')}</select></label>
    <button type="submit" class="btn secondary">ดูผล</button></form>`;
  return navigation + heading(learnerLabel(student),'ผู้เรียนจำลองในรายวิชา' + COURSE,picker + printButton()) +
    `<section class="learner-summary" aria-labelledby="learner-summary-heading">
    <h2 id="learner-summary-heading" class="sr-only">ภาพรวมผู้เรียน</h2><dl class="learner-facts">
    <div><dt>คะแนนความเข้าใจ</dt><dd><strong>${pct(stats.percent)}</strong><small>${correctCount(stats)}</small></dd></div>
    <div><dt>ความครอบคลุม</dt><dd><strong>${coverage(stats)}</strong><small>${assessedCount(stats)}</small></dd></div>
    <div><dt>ส่งคำตอบทั้งหมด</dt><dd><strong>${stats.attempts} <span>ครั้ง</span></strong><small>รวมการตอบซ้ำและข้อสอบฉบับก่อนหน้า</small></dd></div></dl>
    <p class="simulation-caption">${local} · หน้าฝึกของนักศึกษาใช้รหัส ${DEMO_STUDENT}</p><div class="learner-skill-shortcut">${skillShortcut()}</div></section>
    <section class="learner-review" aria-labelledby="learner-review-heading"><span class="tile violet">${icon('book',21)}</span>
      <div><h2 id="learner-review-heading">หัวข้อชวนทบทวน</h2><p><strong>${esc(next.name)}</strong></p><p>${esc(reason)}</p>
        ${missed ? `<p>รวมทุก CLO ยังมี ${missed} ข้อที่ตอบผิดล่าสุด</p>` : stats.assessed ? '<p>ยังไม่มีข้อที่ตอบผิดในคำตอบล่าสุดของข้อสอบฉบับปัจจุบัน</p>' : ''}</div>
      ${missed ? button('ดูข้อที่ยังตอบผิด','show-missed','btn secondary','down') : ''}</section>
    <section class="learner-outcomes" aria-labelledby="learner-clo-heading"><h2 id="learner-clo-heading">ความเข้าใจราย CLO</h2>
      <div class="mastery-outcomes">${stats.byClo.map(cloResult).join('')}</div></section>
    ${skillPanel(state,[student.id],'learner',skillFilters)}${historyPanel(state,student,filters,stats.attempts)}`;
}

return { HISTORY_PAGE_SIZE, learnerRoster, facultyLearners, filteredAttempts, attemptRows, attemptCount, noAttempts, facultyLearner };
})();
const module29 = (() => {
const { CLOS } = module3;
const { skillLabel } = module5;
const { matchingRoomPlan, roomNextStep, roomReport } = module22;
const { button, esc } = module17;





const warning = 'ข้อเสนออิงข้อมูลสมมติจากผู้ส่งผลกลับเท่านั้น ยังใช้ยืนยันผลสัมฤทธิ์ทางการเรียนไม่ได้';
const dateTime = new Intl.DateTimeFormat('th-TH',{dateStyle:'medium',timeStyle:'medium',timeZone:'Asia/Bangkok'});
const textLimit = 1500;

function createRoomActivity(state,room,scope,at = new Date()) {
  const group = scope === 'group';
  const players = group ? room.submissions : room.submissions.filter(person => person.playerId === scope);
  if (!players.length) return null;

  const {book} = room;
  const report = roomReport(book,players);
  const next = roomNextStep(state,book,report,players.length);
  const item = next.item ?? report.questions[0];
  const plan = next.item ? next.plan : matchingRoomPlan(state,book.questions[item.number - 1]);
  const context = [
    'สรุป ณ ' + dateTime.format(at) + ' น. (เวลาไทย ตามชุดผลที่แสดงตอนเปิดร่าง)',
    'ห้อง ' + book.name + ' · ' + book.roomId,
    'ขอบเขต ' + (group ? 'รวมผู้ส่งผลในห้อง' : 'รหัสสมมติ ' + scope),
    'ผู้ส่งผลกลับทั้งห้อง ' + room.submissions.length + ' คน · ใช้ในสรุปนี้ ' + players.length + ' คน',
    (next.kind === 'extend' ? 'ข้อตัวอย่างสำหรับต่อยอด ' : 'ข้อที่เสนอให้ใช้ ') +
      item.title + ' · ' + item.revisionId + ' · ' +
      CLOS.find(clo => clo.id === item.clo).name + ' (' + item.clo + ') · ' + skillLabel(item.skillLevel),
    plan ? 'แผนต้นทาง ' + plan.title + ' · หัวข้อ ' + plan.topic : 'ไม่มีแผนต้นทางที่ตรงกับข้อฉบับนี้ในคลัง',
    ...(plan ? ['กิจกรรมเดิมของหัวข้อนี้ ' + (plan.activities.join(' / ') || 'ยังไม่ได้ระบุ')] : [])
  ];
  const evidence = [
    'ทั้งชุด · ตอบถูก ' + report.correct + ' · ยังไม่ถูก ' + (report.assessed - report.correct) +
      ' · ประเมินแล้ว ' + report.assessed + '/' + report.available + ' คู่ผู้เล่น–ข้อสอบ',
    'ทั้งชุด · ข้ามครั้งล่าสุด ' + report.skipped + ' · ยังไม่ประเมิน ' + report.unassessed + ' คู่ผู้เล่น–ข้อสอบ',
    'เฉพาะข้อนี้ · ตอบถูก ' + item.correct + ' · ยังไม่ถูก ' + (item.assessed - item.correct) +
      ' · ประเมินแล้ว ' + item.assessed + '/' + item.available + ' คน',
    'เฉพาะข้อนี้ · ข้ามครั้งล่าสุด ' + item.skipped + ' · ยังไม่ประเมิน ' + item.unassessed + ' คน',
    'ประเมินจากคำตอบที่ส่งล่าสุด การข้ามครั้งล่าสุดอาจเกิดหลังจากมีคำตอบที่ประเมินไว้แล้ว'
  ];
  const followupRule = 'ใช้ข้อ ' + item.revisionId + ' ฉบับเดิม แยกตามรหัสสมมติของผู้ที่ลองซ้ำ';
  const followup = next.kind === 'collect'
    ? 'ชวนผู้ที่ยังไม่มีคำตอบให้ลองทำข้อเดิม บันทึกผู้ที่ตอบและผู้ที่ข้ามแยกกัน แล้วค่อยพิจารณาแนวทางทบทวน'
    : 'ให้ลองตอบอีกครั้งหลังทำกิจกรรม เปรียบเทียบคำตอบที่ส่งก่อนและหลังของคนเดียวกัน และบันทึกการข้ามแยกไว้';
  return {roomId:book.roomId,context,evidence,activity:next.message,followupRule,followup};
}

function roomActivityBody(draft) {
  const lines = values => '<ul>' + values.map(line => '<li>' + esc(line) + '</li>').join('') + '</ul>';
  return `<p class="muted">ร่างนี้ยังไม่เก็บในเว็บ ตรวจว่าได้ไฟล์หรือคัดลอกแผนย่อยไว้ก่อนปิดร่าง หากต้องการใช้ผลใหม่ ให้โหลดหน้าห้องอีกครั้งแล้วเปิดร่างใหม่</p>
    <p class="simulation-caption">${warning}</p>
    <h3>ข้อมูลที่ใช้สรุป</h3>${lines(draft.context)}
    <h3>หลักฐานจากห้อง</h3>${lines(draft.evidence)}
    <form data-form="room-activity-download">
      <label class="field">ข้อเสนอปรับกิจกรรม<textarea name="activity" rows="3" maxlength="${textLimit}" required>${esc(draft.activity)}</textarea></label>
      <p id="room-followup-rule">${esc(draft.followupRule)}</p>
      <label class="field">วิธีติดตามผล<textarea name="followup" rows="3" maxlength="${textLimit}" aria-describedby="room-followup-rule" required>${esc(draft.followup)}</textarea></label>
      <p class="form-error" data-error role="alert" tabindex="-1"></p>
      <div class="actions"><button class="btn primary" type="submit">ยืนยันและดาวน์โหลด .txt</button>
        ${button('ปิดร่าง','close','btn quiet')}</div>
      <p id="room-activity-status" role="status"></p>
      <div id="room-activity-copy" hidden>
        <label class="field" for="room-activity-text">ข้อความแผนย่อยที่ยืนยันแล้ว
          <textarea id="room-activity-text" rows="5" readonly></textarea></label>
        ${button('เลือกข้อความทั้งหมด','room-activity-select','btn secondary')}
      </div>
    </form>`;
}

function roomActivityText(draft,activity,followup) {
  const edits = [activity.trim(),followup.trim()];
  if (edits.some(text => !text || text.length > textLimit))
    throw Error('กรอกกิจกรรมและวิธีติดตามผลอย่างละไม่เกิน 1,500 ตัวอักษร');
  return ['แผนย่อยปรับกิจกรรมจากผลห้อง',...draft.context,'',warning,
    '', 'หลักฐานจากห้อง',...draft.evidence,
    '', 'ข้อเสนอปรับกิจกรรม',edits[0],
    '', 'วิธีติดตามผล',draft.followupRule,edits[1],''].join('\n');
}

return { createRoomActivity, roomActivityBody, roomActivityText };
})();
const module32 = (() => {

/*
qrcode-generator 2.0.4, https://github.com/kazuhikoarase/qrcode-generator
Source package/dist/qrcode.mjs. Only the redundant default export was removed
for the local named-export bundler. Distributed under the MIT License.

Copyright (c) 2009 Kazuhiko Arase

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

//---------------------------------------------------------------------
// qrcode
//---------------------------------------------------------------------

/**
 * qrcode
 * @param typeNumber 1 to 40
 * @param errorCorrectionLevel 'L','M','Q','H'
 */
const qrcode = function(typeNumber, errorCorrectionLevel) {

  const PAD0 = 0xEC;
  const PAD1 = 0x11;

  let _typeNumber = typeNumber;
  const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
  let _modules = null;
  let _moduleCount = 0;
  let _dataCache = null;
  const _dataList = [];

  const _this = {};

  const makeImpl = function(test, maskPattern) {

    _moduleCount = _typeNumber * 4 + 17;
    _modules = function(moduleCount) {
      const modules = new Array(moduleCount);
      for (let row = 0; row < moduleCount; row += 1) {
        modules[row] = new Array(moduleCount);
        for (let col = 0; col < moduleCount; col += 1) {
          modules[row][col] = null;
        }
      }
      return modules;
    }(_moduleCount);

    setupPositionProbePattern(0, 0);
    setupPositionProbePattern(_moduleCount - 7, 0);
    setupPositionProbePattern(0, _moduleCount - 7);
    setupPositionAdjustPattern();
    setupTimingPattern();
    setupTypeInfo(test, maskPattern);

    if (_typeNumber >= 7) {
      setupTypeNumber(test);
    }

    if (_dataCache == null) {
      _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
    }

    mapData(_dataCache, maskPattern);
  };

  const setupPositionProbePattern = function(row, col) {

    for (let r = -1; r <= 7; r += 1) {

      if (row + r <= -1 || _moduleCount <= row + r) continue;

      for (let c = -1; c <= 7; c += 1) {

        if (col + c <= -1 || _moduleCount <= col + c) continue;

        if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
            || (0 <= c && c <= 6 && (r == 0 || r == 6) )
            || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
          _modules[row + r][col + c] = true;
        } else {
          _modules[row + r][col + c] = false;
        }
      }
    }
  };

  const getBestMaskPattern = function() {

    let minLostPoint = 0;
    let pattern = 0;

    for (let i = 0; i < 8; i += 1) {

      makeImpl(true, i);

      const lostPoint = QRUtil.getLostPoint(_this);

      if (i == 0 || minLostPoint > lostPoint) {
        minLostPoint = lostPoint;
        pattern = i;
      }
    }

    return pattern;
  };

  const setupTimingPattern = function() {

    for (let r = 8; r < _moduleCount - 8; r += 1) {
      if (_modules[r][6] != null) {
        continue;
      }
      _modules[r][6] = (r % 2 == 0);
    }

    for (let c = 8; c < _moduleCount - 8; c += 1) {
      if (_modules[6][c] != null) {
        continue;
      }
      _modules[6][c] = (c % 2 == 0);
    }
  };

  const setupPositionAdjustPattern = function() {

    const pos = QRUtil.getPatternPosition(_typeNumber);

    for (let i = 0; i < pos.length; i += 1) {

      for (let j = 0; j < pos.length; j += 1) {

        const row = pos[i];
        const col = pos[j];

        if (_modules[row][col] != null) {
          continue;
        }

        for (let r = -2; r <= 2; r += 1) {

          for (let c = -2; c <= 2; c += 1) {

            if (r == -2 || r == 2 || c == -2 || c == 2
                || (r == 0 && c == 0) ) {
              _modules[row + r][col + c] = true;
            } else {
              _modules[row + r][col + c] = false;
            }
          }
        }
      }
    }
  };

  const setupTypeNumber = function(test) {

    const bits = QRUtil.getBCHTypeNumber(_typeNumber);

    for (let i = 0; i < 18; i += 1) {
      const mod = (!test && ( (bits >> i) & 1) == 1);
      _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
    }

    for (let i = 0; i < 18; i += 1) {
      const mod = (!test && ( (bits >> i) & 1) == 1);
      _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
    }
  };

  const setupTypeInfo = function(test, maskPattern) {

    const data = (_errorCorrectionLevel << 3) | maskPattern;
    const bits = QRUtil.getBCHTypeInfo(data);

    // vertical
    for (let i = 0; i < 15; i += 1) {

      const mod = (!test && ( (bits >> i) & 1) == 1);

      if (i < 6) {
        _modules[i][8] = mod;
      } else if (i < 8) {
        _modules[i + 1][8] = mod;
      } else {
        _modules[_moduleCount - 15 + i][8] = mod;
      }
    }

    // horizontal
    for (let i = 0; i < 15; i += 1) {

      const mod = (!test && ( (bits >> i) & 1) == 1);

      if (i < 8) {
        _modules[8][_moduleCount - i - 1] = mod;
      } else if (i < 9) {
        _modules[8][15 - i - 1 + 1] = mod;
      } else {
        _modules[8][15 - i - 1] = mod;
      }
    }

    // fixed module
    _modules[_moduleCount - 8][8] = (!test);
  };

  const mapData = function(data, maskPattern) {

    let inc = -1;
    let row = _moduleCount - 1;
    let bitIndex = 7;
    let byteIndex = 0;
    const maskFunc = QRUtil.getMaskFunction(maskPattern);

    for (let col = _moduleCount - 1; col > 0; col -= 2) {

      if (col == 6) col -= 1;

      while (true) {

        for (let c = 0; c < 2; c += 1) {

          if (_modules[row][col - c] == null) {

            let dark = false;

            if (byteIndex < data.length) {
              dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
            }

            const mask = maskFunc(row, col - c);

            if (mask) {
              dark = !dark;
            }

            _modules[row][col - c] = dark;
            bitIndex -= 1;

            if (bitIndex == -1) {
              byteIndex += 1;
              bitIndex = 7;
            }
          }
        }

        row += inc;

        if (row < 0 || _moduleCount <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }
  };

  const createBytes = function(buffer, rsBlocks) {

    let offset = 0;

    let maxDcCount = 0;
    let maxEcCount = 0;

    const dcdata = new Array(rsBlocks.length);
    const ecdata = new Array(rsBlocks.length);

    for (let r = 0; r < rsBlocks.length; r += 1) {

      const dcCount = rsBlocks[r].dataCount;
      const ecCount = rsBlocks[r].totalCount - dcCount;

      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);

      dcdata[r] = new Array(dcCount);

      for (let i = 0; i < dcdata[r].length; i += 1) {
        dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
      }
      offset += dcCount;

      const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
      const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

      const modPoly = rawPoly.mod(rsPoly);
      ecdata[r] = new Array(rsPoly.getLength() - 1);
      for (let i = 0; i < ecdata[r].length; i += 1) {
        const modIndex = i + modPoly.getLength() - ecdata[r].length;
        ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
      }
    }

    let totalCodeCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalCodeCount += rsBlocks[i].totalCount;
    }

    const data = new Array(totalCodeCount);
    let index = 0;

    for (let i = 0; i < maxDcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < dcdata[r].length) {
          data[index] = dcdata[r][i];
          index += 1;
        }
      }
    }

    for (let i = 0; i < maxEcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < ecdata[r].length) {
          data[index] = ecdata[r][i];
          index += 1;
        }
      }
    }

    return data;
  };

  const createData = function(typeNumber, errorCorrectionLevel, dataList) {

    const rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

    const buffer = qrBitBuffer();

    for (let i = 0; i < dataList.length; i += 1) {
      const data = dataList[i];
      buffer.put(data.getMode(), 4);
      buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
      data.write(buffer);
    }

    // calc num max data.
    let totalDataCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalDataCount += rsBlocks[i].dataCount;
    }

    if (buffer.getLengthInBits() > totalDataCount * 8) {
      throw 'code length overflow. ('
        + buffer.getLengthInBits()
        + '>'
        + totalDataCount * 8
        + ')';
    }

    // end code
    if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
      buffer.put(0, 4);
    }

    // padding
    while (buffer.getLengthInBits() % 8 != 0) {
      buffer.putBit(false);
    }

    // padding
    while (true) {

      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD0, 8);

      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD1, 8);
    }

    return createBytes(buffer, rsBlocks);
  };

  _this.addData = function(data, mode) {

    mode = mode || 'Byte';

    let newData = null;

    switch(mode) {
    case 'Numeric' :
      newData = qrNumber(data);
      break;
    case 'Alphanumeric' :
      newData = qrAlphaNum(data);
      break;
    case 'Byte' :
      newData = qr8BitByte(data);
      break;
    case 'Kanji' :
      newData = qrKanji(data);
      break;
    default :
      throw 'mode:' + mode;
    }

    _dataList.push(newData);
    _dataCache = null;
  };

  _this.isDark = function(row, col) {
    if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
      throw row + ',' + col;
    }
    return _modules[row][col];
  };

  _this.getModuleCount = function() {
    return _moduleCount;
  };

  _this.make = function() {
    if (_typeNumber < 1) {
      let typeNumber = 1;

      for (; typeNumber < 40; typeNumber++) {
        const rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
        const buffer = qrBitBuffer();

        for (let i = 0; i < _dataList.length; i++) {
          const data = _dataList[i];
          buffer.put(data.getMode(), 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
          data.write(buffer);
        }

        let totalDataCount = 0;
        for (let i = 0; i < rsBlocks.length; i++) {
          totalDataCount += rsBlocks[i].dataCount;
        }

        if (buffer.getLengthInBits() <= totalDataCount * 8) {
          break;
        }
      }

      _typeNumber = typeNumber;
    }

    makeImpl(false, getBestMaskPattern() );
  };

  _this.createTableTag = function(cellSize, margin) {

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    let qrHtml = '';

    qrHtml += '<table style="';
    qrHtml += ' border-width: 0px; border-style: none;';
    qrHtml += ' border-collapse: collapse;';
    qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
    qrHtml += '">';
    qrHtml += '<tbody>';

    for (let r = 0; r < _this.getModuleCount(); r += 1) {

      qrHtml += '<tr>';

      for (let c = 0; c < _this.getModuleCount(); c += 1) {
        qrHtml += '<td style="';
        qrHtml += ' border-width: 0px; border-style: none;';
        qrHtml += ' border-collapse: collapse;';
        qrHtml += ' padding: 0px; margin: 0px;';
        qrHtml += ' width: ' + cellSize + 'px;';
        qrHtml += ' height: ' + cellSize + 'px;';
        qrHtml += ' background-color: ';
        qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
        qrHtml += ';';
        qrHtml += '"/>';
      }

      qrHtml += '</tr>';
    }

    qrHtml += '</tbody>';
    qrHtml += '</table>';

    return qrHtml;
  };

  _this.createSvgTag = function(cellSize, margin, alt, title) {

    let opts = {};
    if (typeof arguments[0] == 'object') {
      // Called by options.
      opts = arguments[0];
      // overwrite cellSize and margin.
      cellSize = opts.cellSize;
      margin = opts.margin;
      alt = opts.alt;
      title = opts.title;
    }

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    // Compose alt property surrogate
    alt = (typeof alt === 'string') ? {text: alt} : alt || {};
    alt.text = alt.text || null;
    alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

    // Compose title property surrogate
    title = (typeof title === 'string') ? {text: title} : title || {};
    title.text = title.text || null;
    title.id = (title.text) ? title.id || 'qrcode-title' : null;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    let c, mc, r, mr, qrSvg='', rect;

    rect = 'l' + cellSize + ',0 0,' + cellSize +
      ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

    qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
    qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
    qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
    qrSvg += ' preserveAspectRatio="xMinYMin meet"';
    qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
        escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
    qrSvg += '>';
    qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
        escapeXml(title.text) + '</title>' : '';
    qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
        escapeXml(alt.text) + '</description>' : '';
    qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
    qrSvg += '<path d="';

    for (r = 0; r < _this.getModuleCount(); r += 1) {
      mr = r * cellSize + margin;
      for (c = 0; c < _this.getModuleCount(); c += 1) {
        if (_this.isDark(r, c) ) {
          mc = c*cellSize+margin;
          qrSvg += 'M' + mc + ',' + mr + rect;
        }
      }
    }

    qrSvg += '" stroke="transparent" fill="black"/>';
    qrSvg += '</svg>';

    return qrSvg;
  };

  _this.createDataURL = function(cellSize, margin) {

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;

    return createDataURL(size, size, function(x, y) {
      if (min <= x && x < max && min <= y && y < max) {
        const c = Math.floor( (x - min) / cellSize);
        const r = Math.floor( (y - min) / cellSize);
        return _this.isDark(r, c)? 0 : 1;
      } else {
        return 1;
      }
    } );
  };

  _this.createImgTag = function(cellSize, margin, alt) {

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;

    let img = '';
    img += '<img';
    img += '\u0020src="';
    img += _this.createDataURL(cellSize, margin);
    img += '"';
    img += '\u0020width="';
    img += size;
    img += '"';
    img += '\u0020height="';
    img += size;
    img += '"';
    if (alt) {
      img += '\u0020alt="';
      img += escapeXml(alt);
      img += '"';
    }
    img += '/>';

    return img;
  };

  const escapeXml = function(s) {
    let escaped = '';
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charAt(i);
      switch(c) {
      case '<': escaped += '&lt;'; break;
      case '>': escaped += '&gt;'; break;
      case '&': escaped += '&amp;'; break;
      case '"': escaped += '&quot;'; break;
      default : escaped += c; break;
      }
    }
    return escaped;
  };

  const _createHalfASCII = function(margin) {
    const cellSize = 1;
    margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;

    let y, x, r1, r2, p;

    const blocks = {
      '██': '█',
      '█ ': '▀',
      ' █': '▄',
      '  ': ' '
    };

    const blocksLastLineNoMargin = {
      '██': '▀',
      '█ ': '▀',
      ' █': ' ',
      '  ': ' '
    };

    let ascii = '';
    for (y = 0; y < size; y += 2) {
      r1 = Math.floor((y - min) / cellSize);
      r2 = Math.floor((y + 1 - min) / cellSize);
      for (x = 0; x < size; x += 1) {
        p = '█';

        if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
          p = ' ';
        }

        if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
          p += ' ';
        }
        else {
          p += '█';
        }

        // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
        ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
      }

      ascii += '\n';
    }

    if (size % 2 && margin > 0) {
      return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
    }

    return ascii.substring(0, ascii.length-1);
  };

  _this.createASCII = function(cellSize, margin) {
    cellSize = cellSize || 1;

    if (cellSize < 2) {
      return _createHalfASCII(margin);
    }

    cellSize -= 1;
    margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;

    let y, x, r, p;

    const white = Array(cellSize+1).join('██');
    const black = Array(cellSize+1).join('  ');

    let ascii = '';
    let line = '';
    for (y = 0; y < size; y += 1) {
      r = Math.floor( (y - min) / cellSize);
      line = '';
      for (x = 0; x < size; x += 1) {
        p = 1;

        if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
          p = 0;
        }

        // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
        line += p ? white : black;
      }

      for (r = 0; r < cellSize; r += 1) {
        ascii += line + '\n';
      }
    }

    return ascii.substring(0, ascii.length-1);
  };

  _this.renderTo2dContext = function(context, cellSize) {
    cellSize = cellSize || 2;
    const length = _this.getModuleCount();
    for (let row = 0; row < length; row++) {
      for (let col = 0; col < length; col++) {
        context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
        context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      }
    }
  }

  return _this;
};

//---------------------------------------------------------------------
// qrcode.stringToBytes
//---------------------------------------------------------------------

qrcode.stringToBytes = function(s) {
  const bytes = [];
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    bytes.push(c & 0xff);
  }
  return bytes;
};

//---------------------------------------------------------------------
// qrcode.createStringToBytes
//---------------------------------------------------------------------

/**
 * @param unicodeData base64 string of byte array.
 * [16bit Unicode],[16bit Bytes], ...
 * @param numChars
 */
qrcode.createStringToBytes = function(unicodeData, numChars) {

  // create conversion map.

  const unicodeMap = function() {

    const bin = base64DecodeInputStream(unicodeData);
    const read = function() {
      const b = bin.read();
      if (b == -1) throw 'eof';
      return b;
    };

    let count = 0;
    const unicodeMap = {};
    while (true) {
      const b0 = bin.read();
      if (b0 == -1) break;
      const b1 = read();
      const b2 = read();
      const b3 = read();
      const k = String.fromCharCode( (b0 << 8) | b1);
      const v = (b2 << 8) | b3;
      unicodeMap[k] = v;
      count += 1;
    }
    if (count != numChars) {
      throw count + ' != ' + numChars;
    }

    return unicodeMap;
  }();

  const unknownChar = '?'.charCodeAt(0);

  return function(s) {
    const bytes = [];
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charCodeAt(i);
      if (c < 128) {
        bytes.push(c);
      } else {
        const b = unicodeMap[s.charAt(i)];
        if (typeof b == 'number') {
          if ( (b & 0xff) == b) {
            // 1byte
            bytes.push(b);
          } else {
            // 2bytes
            bytes.push(b >>> 8);
            bytes.push(b & 0xff);
          }
        } else {
          bytes.push(unknownChar);
        }
      }
    }
    return bytes;
  };
};

//---------------------------------------------------------------------
// QRMode
//---------------------------------------------------------------------

const QRMode = {
  MODE_NUMBER :    1 << 0,
  MODE_ALPHA_NUM : 1 << 1,
  MODE_8BIT_BYTE : 1 << 2,
  MODE_KANJI :     1 << 3
};

//---------------------------------------------------------------------
// QRErrorCorrectionLevel
//---------------------------------------------------------------------

const QRErrorCorrectionLevel = {
  L : 1,
  M : 0,
  Q : 3,
  H : 2
};

//---------------------------------------------------------------------
// QRMaskPattern
//---------------------------------------------------------------------

const QRMaskPattern = {
  PATTERN000 : 0,
  PATTERN001 : 1,
  PATTERN010 : 2,
  PATTERN011 : 3,
  PATTERN100 : 4,
  PATTERN101 : 5,
  PATTERN110 : 6,
  PATTERN111 : 7
};

//---------------------------------------------------------------------
// QRUtil
//---------------------------------------------------------------------

const QRUtil = function() {

  const PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ];
  const G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
  const G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
  const G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

  const _this = {};

  const getBCHDigit = function(data) {
    let digit = 0;
    while (data != 0) {
      digit += 1;
      data >>>= 1;
    }
    return digit;
  };

  _this.getBCHTypeInfo = function(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
      d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
    }
    return ( (data << 10) | d) ^ G15_MASK;
  };

  _this.getBCHTypeNumber = function(data) {
    let d = data << 12;
    while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
      d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
    }
    return (data << 12) | d;
  };

  _this.getPatternPosition = function(typeNumber) {
    return PATTERN_POSITION_TABLE[typeNumber - 1];
  };

  _this.getMaskFunction = function(maskPattern) {

    switch (maskPattern) {

    case QRMaskPattern.PATTERN000 :
      return function(i, j) { return (i + j) % 2 == 0; };
    case QRMaskPattern.PATTERN001 :
      return function(i, j) { return i % 2 == 0; };
    case QRMaskPattern.PATTERN010 :
      return function(i, j) { return j % 3 == 0; };
    case QRMaskPattern.PATTERN011 :
      return function(i, j) { return (i + j) % 3 == 0; };
    case QRMaskPattern.PATTERN100 :
      return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
    case QRMaskPattern.PATTERN101 :
      return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
    case QRMaskPattern.PATTERN110 :
      return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
    case QRMaskPattern.PATTERN111 :
      return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

    default :
      throw 'bad maskPattern:' + maskPattern;
    }
  };

  _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
    let a = qrPolynomial([1], 0);
    for (let i = 0; i < errorCorrectLength; i += 1) {
      a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
    }
    return a;
  };

  _this.getLengthInBits = function(mode, type) {

    if (1 <= type && type < 10) {

      // 1 - 9

      switch(mode) {
      case QRMode.MODE_NUMBER    : return 10;
      case QRMode.MODE_ALPHA_NUM : return 9;
      case QRMode.MODE_8BIT_BYTE : return 8;
      case QRMode.MODE_KANJI     : return 8;
      default :
        throw 'mode:' + mode;
      }

    } else if (type < 27) {

      // 10 - 26

      switch(mode) {
      case QRMode.MODE_NUMBER    : return 12;
      case QRMode.MODE_ALPHA_NUM : return 11;
      case QRMode.MODE_8BIT_BYTE : return 16;
      case QRMode.MODE_KANJI     : return 10;
      default :
        throw 'mode:' + mode;
      }

    } else if (type < 41) {

      // 27 - 40

      switch(mode) {
      case QRMode.MODE_NUMBER    : return 14;
      case QRMode.MODE_ALPHA_NUM : return 13;
      case QRMode.MODE_8BIT_BYTE : return 16;
      case QRMode.MODE_KANJI     : return 12;
      default :
        throw 'mode:' + mode;
      }

    } else {
      throw 'type:' + type;
    }
  };

  _this.getLostPoint = function(qrcode) {

    const moduleCount = qrcode.getModuleCount();

    let lostPoint = 0;

    // LEVEL1

    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {

        let sameCount = 0;
        const dark = qrcode.isDark(row, col);

        for (let r = -1; r <= 1; r += 1) {

          if (row + r < 0 || moduleCount <= row + r) {
            continue;
          }

          for (let c = -1; c <= 1; c += 1) {

            if (col + c < 0 || moduleCount <= col + c) {
              continue;
            }

            if (r == 0 && c == 0) {
              continue;
            }

            if (dark == qrcode.isDark(row + r, col + c) ) {
              sameCount += 1;
            }
          }
        }

        if (sameCount > 5) {
          lostPoint += (3 + sameCount - 5);
        }
      }
    };

    // LEVEL2

    for (let row = 0; row < moduleCount - 1; row += 1) {
      for (let col = 0; col < moduleCount - 1; col += 1) {
        let count = 0;
        if (qrcode.isDark(row, col) ) count += 1;
        if (qrcode.isDark(row + 1, col) ) count += 1;
        if (qrcode.isDark(row, col + 1) ) count += 1;
        if (qrcode.isDark(row + 1, col + 1) ) count += 1;
        if (count == 0 || count == 4) {
          lostPoint += 3;
        }
      }
    }

    // LEVEL3

    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount - 6; col += 1) {
        if (qrcode.isDark(row, col)
            && !qrcode.isDark(row, col + 1)
            &&  qrcode.isDark(row, col + 2)
            &&  qrcode.isDark(row, col + 3)
            &&  qrcode.isDark(row, col + 4)
            && !qrcode.isDark(row, col + 5)
            &&  qrcode.isDark(row, col + 6) ) {
          lostPoint += 40;
        }
      }
    }

    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount - 6; row += 1) {
        if (qrcode.isDark(row, col)
            && !qrcode.isDark(row + 1, col)
            &&  qrcode.isDark(row + 2, col)
            &&  qrcode.isDark(row + 3, col)
            &&  qrcode.isDark(row + 4, col)
            && !qrcode.isDark(row + 5, col)
            &&  qrcode.isDark(row + 6, col) ) {
          lostPoint += 40;
        }
      }
    }

    // LEVEL4

    let darkCount = 0;

    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount; row += 1) {
        if (qrcode.isDark(row, col) ) {
          darkCount += 1;
        }
      }
    }

    const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
    lostPoint += ratio * 10;

    return lostPoint;
  };

  return _this;
}();

//---------------------------------------------------------------------
// QRMath
//---------------------------------------------------------------------

const QRMath = function() {

  const EXP_TABLE = new Array(256);
  const LOG_TABLE = new Array(256);

  // initialize tables
  for (let i = 0; i < 8; i += 1) {
    EXP_TABLE[i] = 1 << i;
  }
  for (let i = 8; i < 256; i += 1) {
    EXP_TABLE[i] = EXP_TABLE[i - 4]
      ^ EXP_TABLE[i - 5]
      ^ EXP_TABLE[i - 6]
      ^ EXP_TABLE[i - 8];
  }
  for (let i = 0; i < 255; i += 1) {
    LOG_TABLE[EXP_TABLE[i] ] = i;
  }

  const _this = {};

  _this.glog = function(n) {

    if (n < 1) {
      throw 'glog(' + n + ')';
    }

    return LOG_TABLE[n];
  };

  _this.gexp = function(n) {

    while (n < 0) {
      n += 255;
    }

    while (n >= 256) {
      n -= 255;
    }

    return EXP_TABLE[n];
  };

  return _this;
}();

//---------------------------------------------------------------------
// qrPolynomial
//---------------------------------------------------------------------

const qrPolynomial = function(num, shift) {

  if (typeof num.length == 'undefined') {
    throw num.length + '/' + shift;
  }

  const _num = function() {
    let offset = 0;
    while (offset < num.length && num[offset] == 0) {
      offset += 1;
    }
    const _num = new Array(num.length - offset + shift);
    for (let i = 0; i < num.length - offset; i += 1) {
      _num[i] = num[i + offset];
    }
    return _num;
  }();

  const _this = {};

  _this.getAt = function(index) {
    return _num[index];
  };

  _this.getLength = function() {
    return _num.length;
  };

  _this.multiply = function(e) {

    const num = new Array(_this.getLength() + e.getLength() - 1);

    for (let i = 0; i < _this.getLength(); i += 1) {
      for (let j = 0; j < e.getLength(); j += 1) {
        num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
      }
    }

    return qrPolynomial(num, 0);
  };

  _this.mod = function(e) {

    if (_this.getLength() - e.getLength() < 0) {
      return _this;
    }

    const ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

    const num = new Array(_this.getLength() );
    for (let i = 0; i < _this.getLength(); i += 1) {
      num[i] = _this.getAt(i);
    }

    for (let i = 0; i < e.getLength(); i += 1) {
      num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
    }

    // recursive call
    return qrPolynomial(num, 0).mod(e);
  };

  return _this;
};

//---------------------------------------------------------------------
// QRRSBlock
//---------------------------------------------------------------------

const QRRSBlock = function() {

  const RS_BLOCK_TABLE = [

    // L
    // M
    // Q
    // H

    // 1
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],

    // 2
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],

    // 3
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],

    // 4
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],

    // 5
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],

    // 6
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],

    // 7
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],

    // 8
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],

    // 9
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],

    // 10
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],

    // 11
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],

    // 12
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],

    // 13
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],

    // 14
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],

    // 15
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],

    // 16
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],

    // 17
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],

    // 18
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],

    // 19
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],

    // 20
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],

    // 21
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],

    // 22
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],

    // 23
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],

    // 24
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],

    // 25
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],

    // 26
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],

    // 27
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],

    // 28
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],

    // 29
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],

    // 30
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],

    // 31
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],

    // 32
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],

    // 33
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],

    // 34
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],

    // 35
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],

    // 36
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],

    // 37
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],

    // 38
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],

    // 39
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],

    // 40
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16]
  ];

  const qrRSBlock = function(totalCount, dataCount) {
    const _this = {};
    _this.totalCount = totalCount;
    _this.dataCount = dataCount;
    return _this;
  };

  const _this = {};

  const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

    switch(errorCorrectionLevel) {
    case QRErrorCorrectionLevel.L :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
    case QRErrorCorrectionLevel.M :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
    case QRErrorCorrectionLevel.Q :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
    case QRErrorCorrectionLevel.H :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
    default :
      return undefined;
    }
  };

  _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

    const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

    if (typeof rsBlock == 'undefined') {
      throw 'bad rs block @ typeNumber:' + typeNumber +
          '/errorCorrectionLevel:' + errorCorrectionLevel;
    }

    const length = rsBlock.length / 3;

    const list = [];

    for (let i = 0; i < length; i += 1) {

      const count = rsBlock[i * 3 + 0];
      const totalCount = rsBlock[i * 3 + 1];
      const dataCount = rsBlock[i * 3 + 2];

      for (let j = 0; j < count; j += 1) {
        list.push(qrRSBlock(totalCount, dataCount) );
      }
    }

    return list;
  };

  return _this;
}();

//---------------------------------------------------------------------
// qrBitBuffer
//---------------------------------------------------------------------

const qrBitBuffer = function() {

  const _buffer = [];
  let _length = 0;

  const _this = {};

  _this.getBuffer = function() {
    return _buffer;
  };

  _this.getAt = function(index) {
    const bufIndex = Math.floor(index / 8);
    return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
  };

  _this.put = function(num, length) {
    for (let i = 0; i < length; i += 1) {
      _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
    }
  };

  _this.getLengthInBits = function() {
    return _length;
  };

  _this.putBit = function(bit) {

    const bufIndex = Math.floor(_length / 8);
    if (_buffer.length <= bufIndex) {
      _buffer.push(0);
    }

    if (bit) {
      _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
    }

    _length += 1;
  };

  return _this;
};

//---------------------------------------------------------------------
// qrNumber
//---------------------------------------------------------------------

const qrNumber = function(data) {

  const _mode = QRMode.MODE_NUMBER;
  const _data = data;

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return _data.length;
  };

  _this.write = function(buffer) {

    const data = _data;

    let i = 0;

    while (i + 2 < data.length) {
      buffer.put(strToNum(data.substring(i, i + 3) ), 10);
      i += 3;
    }

    if (i < data.length) {
      if (data.length - i == 1) {
        buffer.put(strToNum(data.substring(i, i + 1) ), 4);
      } else if (data.length - i == 2) {
        buffer.put(strToNum(data.substring(i, i + 2) ), 7);
      }
    }
  };

  const strToNum = function(s) {
    let num = 0;
    for (let i = 0; i < s.length; i += 1) {
      num = num * 10 + chatToNum(s.charAt(i) );
    }
    return num;
  };

  const chatToNum = function(c) {
    if ('0' <= c && c <= '9') {
      return c.charCodeAt(0) - '0'.charCodeAt(0);
    }
    throw 'illegal char :' + c;
  };

  return _this;
};

//---------------------------------------------------------------------
// qrAlphaNum
//---------------------------------------------------------------------

const qrAlphaNum = function(data) {

  const _mode = QRMode.MODE_ALPHA_NUM;
  const _data = data;

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return _data.length;
  };

  _this.write = function(buffer) {

    const s = _data;

    let i = 0;

    while (i + 1 < s.length) {
      buffer.put(
        getCode(s.charAt(i) ) * 45 +
        getCode(s.charAt(i + 1) ), 11);
      i += 2;
    }

    if (i < s.length) {
      buffer.put(getCode(s.charAt(i) ), 6);
    }
  };

  const getCode = function(c) {

    if ('0' <= c && c <= '9') {
      return c.charCodeAt(0) - '0'.charCodeAt(0);
    } else if ('A' <= c && c <= 'Z') {
      return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
    } else {
      switch (c) {
      case '\u0020' : return 36;
      case '$' : return 37;
      case '%' : return 38;
      case '*' : return 39;
      case '+' : return 40;
      case '-' : return 41;
      case '.' : return 42;
      case '/' : return 43;
      case ':' : return 44;
      default :
        throw 'illegal char :' + c;
      }
    }
  };

  return _this;
};

//---------------------------------------------------------------------
// qr8BitByte
//---------------------------------------------------------------------

const qr8BitByte = function(data) {

  const _mode = QRMode.MODE_8BIT_BYTE;
  const _data = data;
  const _bytes = qrcode.stringToBytes(data);

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return _bytes.length;
  };

  _this.write = function(buffer) {
    for (let i = 0; i < _bytes.length; i += 1) {
      buffer.put(_bytes[i], 8);
    }
  };

  return _this;
};

//---------------------------------------------------------------------
// qrKanji
//---------------------------------------------------------------------

const qrKanji = function(data) {

  const _mode = QRMode.MODE_KANJI;
  const _data = data;

  const stringToBytes = qrcode.stringToBytes;
  !function(c, code) {
    // self test for sjis support.
    const test = stringToBytes(c);
    if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
      throw 'sjis not supported.';
    }
  }('\u53cb', 0x9746);

  const _bytes = stringToBytes(data);

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return ~~(_bytes.length / 2);
  };

  _this.write = function(buffer) {

    const data = _bytes;

    let i = 0;

    while (i + 1 < data.length) {

      let c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

      if (0x8140 <= c && c <= 0x9FFC) {
        c -= 0x8140;
      } else if (0xE040 <= c && c <= 0xEBBF) {
        c -= 0xC140;
      } else {
        throw 'illegal char at ' + (i + 1) + '/' + c;
      }

      c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

      buffer.put(c, 13);

      i += 2;
    }

    if (i < data.length) {
      throw 'illegal char at ' + (i + 1);
    }
  };

  return _this;
};

//=====================================================================
// GIF Support etc.
//

//---------------------------------------------------------------------
// byteArrayOutputStream
//---------------------------------------------------------------------

const byteArrayOutputStream = function() {

  const _bytes = [];

  const _this = {};

  _this.writeByte = function(b) {
    _bytes.push(b & 0xff);
  };

  _this.writeShort = function(i) {
    _this.writeByte(i);
    _this.writeByte(i >>> 8);
  };

  _this.writeBytes = function(b, off, len) {
    off = off || 0;
    len = len || b.length;
    for (let i = 0; i < len; i += 1) {
      _this.writeByte(b[i + off]);
    }
  };

  _this.writeString = function(s) {
    for (let i = 0; i < s.length; i += 1) {
      _this.writeByte(s.charCodeAt(i) );
    }
  };

  _this.toByteArray = function() {
    return _bytes;
  };

  _this.toString = function() {
    let s = '';
    s += '[';
    for (let i = 0; i < _bytes.length; i += 1) {
      if (i > 0) {
        s += ',';
      }
      s += _bytes[i];
    }
    s += ']';
    return s;
  };

  return _this;
};

//---------------------------------------------------------------------
// base64EncodeOutputStream
//---------------------------------------------------------------------

const base64EncodeOutputStream = function() {

  let _buffer = 0;
  let _buflen = 0;
  let _length = 0;
  let _base64 = '';

  const _this = {};

  const writeEncoded = function(b) {
    _base64 += String.fromCharCode(encode(b & 0x3f) );
  };

  const encode = function(n) {
    if (n < 0) {
      throw 'n:' + n;
    } else if (n < 26) {
      return 0x41 + n;
    } else if (n < 52) {
      return 0x61 + (n - 26);
    } else if (n < 62) {
      return 0x30 + (n - 52);
    } else if (n == 62) {
      return 0x2b;
    } else if (n == 63) {
      return 0x2f;
    } else {
      throw 'n:' + n;
    }
  };

  _this.writeByte = function(n) {

    _buffer = (_buffer << 8) | (n & 0xff);
    _buflen += 8;
    _length += 1;

    while (_buflen >= 6) {
      writeEncoded(_buffer >>> (_buflen - 6) );
      _buflen -= 6;
    }
  };

  _this.flush = function() {

    if (_buflen > 0) {
      writeEncoded(_buffer << (6 - _buflen) );
      _buffer = 0;
      _buflen = 0;
    }

    if (_length % 3 != 0) {
      // padding
      const padlen = 3 - _length % 3;
      for (let i = 0; i < padlen; i += 1) {
        _base64 += '=';
      }
    }
  };

  _this.toString = function() {
    return _base64;
  };

  return _this;
};

//---------------------------------------------------------------------
// base64DecodeInputStream
//---------------------------------------------------------------------

const base64DecodeInputStream = function(str) {

  const _str = str;
  let _pos = 0;
  let _buffer = 0;
  let _buflen = 0;

  const _this = {};

  _this.read = function() {

    while (_buflen < 8) {

      if (_pos >= _str.length) {
        if (_buflen == 0) {
          return -1;
        }
        throw 'unexpected end of file./' + _buflen;
      }

      const c = _str.charAt(_pos);
      _pos += 1;

      if (c == '=') {
        _buflen = 0;
        return -1;
      } else if (c.match(/^\s$/) ) {
        // ignore if whitespace.
        continue;
      }

      _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
      _buflen += 6;
    }

    const n = (_buffer >>> (_buflen - 8) ) & 0xff;
    _buflen -= 8;
    return n;
  };

  const decode = function(c) {
    if (0x41 <= c && c <= 0x5a) {
      return c - 0x41;
    } else if (0x61 <= c && c <= 0x7a) {
      return c - 0x61 + 26;
    } else if (0x30 <= c && c <= 0x39) {
      return c - 0x30 + 52;
    } else if (c == 0x2b) {
      return 62;
    } else if (c == 0x2f) {
      return 63;
    } else {
      throw 'c:' + c;
    }
  };

  return _this;
};

//---------------------------------------------------------------------
// gifImage (B/W)
//---------------------------------------------------------------------

const gifImage = function(width, height) {

  const _width = width;
  const _height = height;
  const _data = new Array(width * height);

  const _this = {};

  _this.setPixel = function(x, y, pixel) {
    _data[y * _width + x] = pixel;
  };

  _this.write = function(out) {

    //---------------------------------
    // GIF Signature

    out.writeString('GIF87a');

    //---------------------------------
    // Screen Descriptor

    out.writeShort(_width);
    out.writeShort(_height);

    out.writeByte(0x80); // 2bit
    out.writeByte(0);
    out.writeByte(0);

    //---------------------------------
    // Global Color Map

    // black
    out.writeByte(0x00);
    out.writeByte(0x00);
    out.writeByte(0x00);

    // white
    out.writeByte(0xff);
    out.writeByte(0xff);
    out.writeByte(0xff);

    //---------------------------------
    // Image Descriptor

    out.writeString(',');
    out.writeShort(0);
    out.writeShort(0);
    out.writeShort(_width);
    out.writeShort(_height);
    out.writeByte(0);

    //---------------------------------
    // Local Color Map

    //---------------------------------
    // Raster Data

    const lzwMinCodeSize = 2;
    const raster = getLZWRaster(lzwMinCodeSize);

    out.writeByte(lzwMinCodeSize);

    let offset = 0;

    while (raster.length - offset > 255) {
      out.writeByte(255);
      out.writeBytes(raster, offset, 255);
      offset += 255;
    }

    out.writeByte(raster.length - offset);
    out.writeBytes(raster, offset, raster.length - offset);
    out.writeByte(0x00);

    //---------------------------------
    // GIF Terminator
    out.writeString(';');
  };

  const bitOutputStream = function(out) {

    const _out = out;
    let _bitLength = 0;
    let _bitBuffer = 0;

    const _this = {};

    _this.write = function(data, length) {

      if ( (data >>> length) != 0) {
        throw 'length over';
      }

      while (_bitLength + length >= 8) {
        _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
        length -= (8 - _bitLength);
        data >>>= (8 - _bitLength);
        _bitBuffer = 0;
        _bitLength = 0;
      }

      _bitBuffer = (data << _bitLength) | _bitBuffer;
      _bitLength = _bitLength + length;
    };

    _this.flush = function() {
      if (_bitLength > 0) {
        _out.writeByte(_bitBuffer);
      }
    };

    return _this;
  };

  const getLZWRaster = function(lzwMinCodeSize) {

    const clearCode = 1 << lzwMinCodeSize;
    const endCode = (1 << lzwMinCodeSize) + 1;
    let bitLength = lzwMinCodeSize + 1;

    // Setup LZWTable
    const table = lzwTable();

    for (let i = 0; i < clearCode; i += 1) {
      table.add(String.fromCharCode(i) );
    }
    table.add(String.fromCharCode(clearCode) );
    table.add(String.fromCharCode(endCode) );

    const byteOut = byteArrayOutputStream();
    const bitOut = bitOutputStream(byteOut);

    // clear code
    bitOut.write(clearCode, bitLength);

    let dataIndex = 0;

    let s = String.fromCharCode(_data[dataIndex]);
    dataIndex += 1;

    while (dataIndex < _data.length) {

      const c = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      if (table.contains(s + c) ) {

        s = s + c;

      } else {

        bitOut.write(table.indexOf(s), bitLength);

        if (table.size() < 0xfff) {

          if (table.size() == (1 << bitLength) ) {
            bitLength += 1;
          }

          table.add(s + c);
        }

        s = c;
      }
    }

    bitOut.write(table.indexOf(s), bitLength);

    // end code
    bitOut.write(endCode, bitLength);

    bitOut.flush();

    return byteOut.toByteArray();
  };

  const lzwTable = function() {

    const _map = {};
    let _size = 0;

    const _this = {};

    _this.add = function(key) {
      if (_this.contains(key) ) {
        throw 'dup key:' + key;
      }
      _map[key] = _size;
      _size += 1;
    };

    _this.size = function() {
      return _size;
    };

    _this.indexOf = function(key) {
      return _map[key];
    };

    _this.contains = function(key) {
      return typeof _map[key] != 'undefined';
    };

    return _this;
  };

  return _this;
};

const createDataURL = function(width, height, getPixel) {
  const gif = gifImage(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      gif.setPixel(x, y, getPixel(x, y) );
    }
  }

  const b = byteArrayOutputStream();
  gif.write(b);

  const base64 = base64EncodeOutputStream();
  const bytes = b.toByteArray();
  for (let i = 0; i < bytes.length; i += 1) {
    base64.writeByte(bytes[i]);
  }
  base64.flush();

  return 'data:image/gif;base64,' + base64;
};



const stringToBytes = qrcode.stringToBytes;

return { qrcode, stringToBytes };
})();
const module31 = (() => {
const { qrcode } = module32;


function roomQrGeometry(url) {
  // Room URLs are serialized as ASCII by URL. Keep each module readable at phone sizes.
  if (typeof url !== 'string' || url.length > 512 || !/^https?:\/\/[\x21-\x7e]+$/.test(url)) return null;
  try {
    const qr = qrcode(0,'M');
    qr.addData(url);
    qr.make();
    const modules = qr.getModuleCount();
    const quiet = 4;
    const runs = [];
    for (let row = 0; row < modules; row++) {
      let column = 0;
      while (column < modules) {
        if (!qr.isDark(row,column)) {
          column++;
          continue;
        }
        const start = column++;
        while (column < modules && qr.isDark(row,column)) column++;
        const width = column - start;
        runs.push(`M${start + quiet} ${row + quiet}h${width}v1h-${width}z`);
      }
    }
    return {size:modules + 2 * quiet,path:runs.join('')};
  } catch {
    return null;
  }
}

function roomQrDetails(url) {
  const geometry = roomQrGeometry(url);
  if (!geometry) return '<p class="muted">สร้าง QR สำหรับลิงก์นี้ไม่ได้ ใช้ปุ่มคัดลอกลิงก์หรือแจกไฟล์ชุดฝึก JSON ได้</p>';
  const {size,path} = geometry;
  return `<details id="room-share-qr" class="lab-outline">
    <summary>แสดง QR เข้าห้อง</summary>
    <figure><svg id="room-join-qr" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="room-qr-title room-qr-description"
      viewBox="0 0 ${size} ${size}" width="300" height="300" shape-rendering="crispEdges">
      <title id="room-qr-title">คิวอาร์โค้ดเข้าห้องทดลอง</title>
      <desc id="room-qr-description">ใช้กล้องมือถือสแกนเพื่อเปิดลิงก์เข้าห้องเดียวกับช่องด้านบน</desc>
      <rect width="${size}" height="${size}" fill="#fff"/><path d="${path}" fill="#000"/>
    </svg><figcaption>ให้ผู้เล่นสแกนด้วยกล้องมือถือ แล้วตรวจชุดฝึกก่อนเริ่ม</figcaption></figure>
  </details>`;
}

return { roomQrGeometry, roomQrDetails };
})();
const module30 = (() => {
const { itemOutcome, optionReport } = module18;
const { CLOS } = module3;
const { roomQrDetails } = module31;
const { approvedRoomItems, makeRoomResult, positionsFor, readRoomToken, ROOM_MAX_ROUNDS, roomSample, roomUrl } = module8;
const { hostedRoom, joinedRoom, roomShelf, roomTurn, stageRoomResults } = module7;
const { matchingRoomPlan, roomDistribution, roomNextStep, roomReport } = module22;
const { skillOptions } = module19;
const { skillLabel } = module5;
const { badge, button, cloChip, empty, esc, heading, icon, letter, pct, routeLink } = module17;










const controls = actions => '<div class="actions">' + actions + '</div>';
const roomsLink = (role,label = 'กลับห้องทดลอง') => routeLink(role,'rooms',label,'btn quiet');
const goRoom = (role,book,label = 'เปิดห้อง') => routeLink(role,'rooms/' + book.roomId,label,'btn secondary','chevron');
const codeLabel = book => `<span class="lab-code">${esc(book.roomId)}</span>`;
const notice = '<p class="lab-notice">ห้องทดลองข้อมูลสมมติ แยกจาก S01–S10 ทุกคนสลับบทบาทได้ ผลเก็บในเบราว์เซอร์และไม่ส่งอัตโนมัติ ห้องนี้ไม่ใช้เก็บคะแนนจริงและไม่ได้ยืนยันตัวตนหรือความแท้ของผล</p>';
const option = (value,label,selected) => `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(label)}</option>`;
const errorField = '<p class="form-error" data-error role="alert" tabindex="-1"></p>';

function roomList(rooms,role) {
  if (!rooms.length) return empty(role === 'faculty' ? 'ยังไม่มีห้องที่สร้างไว้' : 'ยังไม่มีห้องที่เข้าร่วม',
    role === 'faculty' ? 'สร้างห้องจากข้อที่อนุมัติแล้ว หรือเลือกชุดตัวอย่างเพื่อเริ่มเร็ว' : 'เมื่อยืนยันชุดฝึกแล้ว ห้องและรอบที่ค้างจะแสดงที่นี่');
  return `<ul class="lab-room-list">${[...rooms].reverse().map(room => `<li>
    <div><strong>${esc(room.book.name)}</strong><p>${codeLabel(room.book)} · ${room.book.questions.length} ข้อ
      ${role === 'faculty' ? ` · ผู้ส่งผล ${room.submissions.length} คน` : ''}</p></div>
    ${goRoom(role,room.book,role === 'student' && roomTurn(room).kind !== 'complete' ? 'ทำต่อ' : 'เปิดห้อง')}</li>`).join('')}</ul>`;
}

function distribution(book) {
  const {clos,skills} = roomDistribution(book);
  return `<div class="lab-distribution">
    <div><strong>ผลลัพธ์การเรียนรู้</strong><span>${clos.map(item => badge(item.name + ' · ' + item.count,'teal')).join('')}</span></div>
    <div><strong>ระดับโจทย์</strong><span>${skills.map(item => badge(item.name + ' · ' + item.count,'violet')).join('')}</span></div></div>`;
}

function roomOutline(book) {
  return `<details class="lab-outline"><summary>ดูรายการ ${book.questions.length} ข้อในชุด</summary>
    <ol>${book.questions.map(item => `<li><strong>${esc(item.title)}</strong>
      <small>${esc(item.questionId)} · ${esc(item.revisionId)} · ${esc(item.clo)} · ${esc(skillLabel(item.skillLevel))}</small></li>`).join('')}</ol></details>`;
}

function roomPickerRows(state,view) {
  const query = view.search.trim().toLowerCase();
  const items = approvedRoomItems(state).filter(item =>
    (!view.clo || item.clo === view.clo) && (!view.skill || item.skillLevel === view.skill) &&
    (!query || (item.questionId + ' ' + item.title).toLowerCase().includes(query)));
  return items.length ? `<ul class="lab-bank-list">${items.map(item => `<li><label class="lab-pick">
    <input type="checkbox" data-room-pick="${esc(item.questionId)}" value="${esc(item.revisionId)}"${view.selected.get(item.questionId) === item.revisionId ? ' checked' : ''}>
    <span><strong>${esc(item.title)}</strong><small>${esc(item.questionId)} · ${esc(item.clo)} · ${esc(skillLabel(item.skillLevel))}</small></span></label></li>`).join('')}</ul>`
    : '<p class="notice">ไม่พบข้อที่อนุมัติตามตัวกรองนี้ ลองเปลี่ยน CLO ระดับ หรือคำค้น</p>';
}

function createView(state,view) {
  const sampleCount = roomSample(approvedRoomItems(state)).length;
  return heading('สร้างห้องทดลอง','เลือกข้อสอบที่อนุมัติแล้ว 1–10 ข้อ หัวข้อและฉบับข้อสอบจะถูกเก็บตามชุดที่สร้าง',roomsLink('faculty')) +
    `<section class="card lab-picker"><form data-form="room-create">
    <label class="field">ชื่อห้องสมมติ<input id="room-name" name="room-name" maxlength="70" required value="${esc(view.name)}"></label>
    <div class="lab-picker-toolbar">
      <p id="room-selected-count" role="status" aria-live="polite">เลือกแล้ว ${view.selected.size}/10 ข้อ</p>
      <div class="actions">${sampleCount ? button('เลือกชุดตัวอย่าง ' + sampleCount + ' ข้อ','room-sample','btn secondary','sparkle') : ''}
      <button class="btn primary" id="room-create-submit" type="submit"${view.selected.size ? '' : ' disabled'}>สร้างห้อง</button></div>
    </div>${errorField}</form>
    <div class="lab-filters">
      <label class="field">ผลลัพธ์การเรียนรู้<select id="room-filter-clo">${option('','ทุก CLO',view.clo)}
        ${CLOS.map(clo => option(clo.id,clo.id + ' · ' + clo.name,view.clo)).join('')}</select></label>
      <label class="field">ระดับโจทย์<select id="room-filter-skill">${skillOptions(view.skill,{empty:'ทุกระดับ',unclassified:true})}</select></label>
      <label class="field">ค้นข้อสอบ<input id="room-filter-search" type="search" placeholder="ชื่อหรือรหัส เช่น Q31" value="${esc(view.search)}"></label></div>
    <fieldset class="lab-plain"><legend class="sr-only">เลือกข้อสอบสำหรับห้องทดลอง</legend><div id="room-picker-list">${roomPickerRows(state,view)}</div></fieldset></section>`;
}

function metricsReport(report,group) {
  const unit = group ? 'คู่ผู้เรียน–ข้อสอบ' : 'ข้อ';
  const metric = row => `<dl class="lab-metrics">
    <div><dt>คะแนนความเข้าใจ</dt><dd><strong>${pct(row.percent ?? row.mastery ?? null)}</strong>
      <small>${row.assessed ? `ถูกล่าสุด ${row.correct}/${row.assessed} ${unit}` : 'ยังไม่มีคำตอบที่นับคะแนน'}</small></dd></div>
    <div><dt>ความครอบคลุม</dt><dd><strong>${pct(row.available ? row.assessed / row.available * 100 : null,'—')}</strong>
      <small>ประเมินแล้ว ${row.assessed}/${row.available} ${unit}</small></dd></div></dl>`;
  const breakdown = (rows,label) => `<details class="lab-outline"${group ? '' : ' open'}><summary>${label}</summary><ul class="lab-breakdown">
    ${rows.filter(row => row.available).map(row => `<li><strong>${esc(row.name)}</strong>${metric(row)}</li>`).join('')}</ul></details>`;
  const {repeat} = report;
  const delta = repeat.difference;
  const change = repeat.percentagePoints === null
    ? (delta > 0 ? `ถูกเพิ่ม ${delta} ${unit}` : delta < 0 ? `ถูกลด ${Math.abs(delta)} ${unit}` : 'จำนวนถูกเท่าเดิม')
    : `${delta > 0 ? '+' : ''}${repeat.percentagePoints.toFixed(1)} จุดเปอร์เซ็นต์`;
  const repeatHtml = repeat.count ? `<p>ถูกครั้งแรก ${repeat.firstCorrect}/${repeat.count} · ถูกล่าสุด ${repeat.latestCorrect}/${repeat.count} · ${change}</p>
    ${repeat.count < 3 ? '<p class="muted">ข้อมูลจากข้อที่ลองเท่านั้น</p>' : ''}
    <ul class="lab-repeat-groups">${repeat.groups.map(entry => `<li>${badge(entry.label,entry.tone)} ${entry.items.length} ${unit}
      ${entry.items.length ? `<ul>${entry.items.map(item => `<li>${group ? esc(item.studentId) + ' · ' : ''}${esc(item.questionId)} · ${esc(item.clo)} · ${esc(skillLabel(item.skillLevel))}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`
    : '<p>ยังไม่มีข้อมูลเปรียบเทียบ ลองส่งคำตอบข้อเดิมอีกครั้งในห้องนี้</p>';
  return `${metric(report)}<p class="lab-counts">ยังไม่ตอบ ${report.unanswered} · ข้ามในครั้งล่าสุด ${report.skipped} · ยังไม่ได้ประเมิน ${report.unassessed} ${unit}</p>
    ${breakdown(report.byClo,'แยกตาม CLO')}${breakdown(report.bySkill,'แยกตามระดับโจทย์')}
    <details class="lab-outline"${group ? '' : ' open'}><summary>การเปลี่ยนแปลงจากการฝึกซ้ำ</summary>${repeatHtml}</details>`;
}

function roomPlanLink(plan) {
  return routeLink('faculty','plan/' + encodeURIComponent(plan.id) + '/questions','เปิดแผนต้นทาง · ' + plan.topic,'btn quiet');
}

function hostReport(room,scope,state) {
  const people = [...room.submissions].sort((a,b) => a.playerId.localeCompare(b.playerId));
  const person = people.find(player => player.playerId === scope);
  const group = !person;
  const unit = group ? 'คน' : 'ข้อ';
  const report = roomReport(room.book,person ? [person] : people);
  const next = roomNextStep(state,room.book,report,people.length);
  const tip = `<section class="room-next"><h3>ก้าวต่อไปสำหรับอาจารย์</h3>
    ${next.item ? `<p><strong>${esc(next.item.revisionId)} · ${esc(next.item.title)}</strong></p>
      <p>ยังไม่ถูกครั้งล่าสุด ${next.item.latestMissed} ${unit} · ข้ามครั้งล่าสุด ${next.item.skipped} ${unit} · ยังไม่ประเมิน ${next.item.unassessed} ${unit}</p>` : ''}
    <p>${esc(next.message)}</p>
    <div class="actions">${people.length ? button('ปรับกิจกรรมจากผลห้อง','room-activity','btn primary') : ''}
    ${next.plan ? roomPlanLink(next.plan)
      : next.item ? `<p class="muted">ข้อในห้องนี้ไม่มีแผนที่เชื่อมได้กับฉบับปัจจุบันในเครื่อง</p>${routeLink('faculty','plan/import','วางแผนกิจกรรมหรือดูตัวอย่าง','btn quiet')}` : ''}</div></section>`;
  return `<p class="lab-scope"><strong>กำลังดู ${person ? esc(person.playerId) : 'ผลรวมของผู้ส่งผล'}</strong></p>
    ${people.length ? metricsReport(report,group) : '<p>ยังไม่มีผู้ส่งผล นำเข้าไฟล์ผลจากผู้เล่นเพื่อดูข้อมูล</p>'}${tip}
    ${report.priority.length ? `<details class="lab-outline" open><summary>ข้อที่ควรทบทวนและข้อที่ข้ามหรือยังไม่ประเมิน</summary>
      <ol class="lab-priority">${report.priority.map(item => `<li><strong>${esc(item.questionId)} · ${esc(item.title)}</strong>
      <small>${esc(item.clo)} · ${esc(skillLabel(item.skillLevel))} · ${item.assessed ? `ถูกล่าสุด ${item.correct}/${item.assessed} ${unit}` : 'ยังไม่ได้ประเมิน'}
      · ยังไม่ตอบ ${item.unanswered} ${unit} · ข้ามในครั้งล่าสุด ${item.skipped} ${unit} · ยังไม่ประเมิน ${item.unassessed}/${item.available} ${unit}</small></li>`).join('')}</ol></details>` : ''}
    ${people.length ? `<details class="lab-outline"><summary>ดูจำนวนที่เลือกแต่ละตัวเลือก</summary>
      ${report.questions.map(item => {
        const linked = matchingRoomPlan(state,room.book.questions[item.number - 1]);
        return `<details class="item-card"><summary class="item-summary">
          <span class="item-expand">${icon('chevron',17)}</span>
          <strong>${esc(item.revisionId)} · ${esc(item.title)}</strong>${itemOutcome(item,!group)}</summary>
          <div class="item-body">${optionReport(item.choices,item.choiceCounts,item.assessed,item.answer)}
          ${linked ? roomPlanLink(linked) : ''}</div></details>`;
      }).join('')}</details>` : ''}`;
}

function importRows(rows,after = false) {
  return `<ul class="lab-import-rows">${rows.map(row => `<li><strong>${esc(row.label)}</strong>${row.playerId ? ' · ' + esc(row.playerId) : ''}
    <span>${esc(after && row.status === 'new' ? 'เพิ่มผู้ส่งผลแล้ว' : after && row.status === 'extended' ? 'เพิ่มคำตอบต่อท้ายแล้ว' : row.message)}</span></li>`).join('')}</ul>`;
}

function hostView(room,view,href,state) {
  const {book} = room;
  const url = roomUrl(href,book);
  const isFile = new URL(href).protocol === 'file:';
  const pending = view.batch?.id === book.roomId ? stageRoomResults(room,view.batch.files) : null;
  const receipt = view.receipt?.id === book.roomId ? view.receipt.rows : null;
  return heading(book.name,`ห้องทดลอง ${book.roomId} · ${book.questions.length} ข้อ`,roomsLink('faculty')) + notice +
    `<div class="lab-two"><section class="card">
      <h2>แจกชุดฝึก</h2>${distribution(book)}${roomOutline(book)}
      ${url ? `<label class="field">ลิงก์เข้าห้อง<input id="room-share-link" type="text" readonly value="${esc(url)}"></label>
        ${button('คัดลอกลิงก์','room-copy-link','btn secondary')}${roomQrDetails(url)}
        <p class="muted">ลิงก์ตรวจฉบับฐานและความตรงกันของเนื้อหา ผู้เล่นยืนยันก่อนเริ่ม</p>`
        : `<p class="muted">${isFile ? 'เมื่อเปิดแบบออฟไลน์ ให้แลกชุดฝึกด้วยไฟล์ JSON'
          : 'ห้องนี้ใช้ไฟล์ JSON เพื่อคงข้อสอบตามฉบับที่สร้าง ลิงก์ใช้ได้กับชุดที่ตรงกับข้อสอบฐานทุกข้อ'}</p>`}
      <p>ไฟล์ชุดฝึกมีข้อสอบและเฉลยเพื่อให้ฝึกได้ออฟไลน์ ใช้เฉพาะข้อมูลสมมติ</p>
      ${button('ดาวน์โหลดชุดฝึก JSON','room-package','btn primary','download',book.roomId)}
    </section><section class="card"><h2>รับผลจากผู้เล่น</h2>
      <p><strong>จำนวนผู้ส่งผล ${room.submissions.length} คน</strong> · นับเฉพาะไฟล์ผลที่นำเข้าห้องนี้แล้ว</p>
      <label class="field">เลือกไฟล์ผล JSON จากผู้เล่น <small>ตรวจตัวอย่างก่อนยืนยัน เลือกครั้งละไม่เกิน 20 ไฟล์</small>
        <input id="room-result-files" type="file" accept=".json,application/json" multiple></label>
      <details class="lab-outline"><summary>หรือวางข้อความผล</summary>
        <form data-form="room-open-result">
          <label class="field">ข้อความผล JSON<textarea id="room-pasted-result" name="result" rows="4" maxlength="4096" required></textarea></label>
          ${errorField}<button type="submit" class="btn secondary">ตรวจข้อความผล</button>
        </form>
      </details>
      <p id="room-io-status" role="status">${esc(view.status)}</p>
      ${pending ? `<section class="lab-import-preview" aria-labelledby="room-preview-heading"><h3 id="room-preview-heading" tabindex="-1">ตรวจไฟล์ผลก่อนนำเข้า</h3>
        ${importRows(pending.rows)}${pending.changed ? button('ยืนยันนำเข้าผล','room-confirm-results','btn primary','',book.roomId) : ''}</section>` : ''}
      ${receipt ? `<section class="lab-import-preview"><h3>ผลการนำเข้า</h3>${importRows(receipt,true)}</section>` : ''}
    </section></div>
    <section class="card lab-results"><div class="card-head"><div><h2>ผลห้องทดลอง</h2><p>ใช้เฉลยในชุดของอาจารย์คำนวณจากคำตอบที่ได้รับ</p></div>
      ${room.submissions.length ? controls(button('ส่งออก CSV ทั้งห้อง','room-csv','btn secondary','download',book.roomId) +
        button('พิมพ์ / บันทึก PDF','room-print','btn secondary')) : ''}</div>
      ${room.submissions.length ? `<label class="field lab-scope-select">เลือกผลที่ต้องการดู<select id="room-scope">
        ${option('group','รวมผู้ส่งผล',view.scope)}${[...room.submissions].sort((a,b) => a.playerId.localeCompare(b.playerId)).map(person =>
          option(person.playerId,person.playerId,view.scope)).join('')}</select></label>` : ''}
      <p id="room-scope-status" class="sr-only" role="status"></p>
      <div id="room-host-report">${hostReport(room,view.scope,state)}</div></section>`;
}

function studentLibrary(state,view) {
  return heading('เข้าห้องทดลอง','เปิดลิงก์จากอาจารย์หรือเลือกไฟล์ชุดฝึกจากเครื่อง',routeLink('student','dashboard','กลับหน้าแรก','btn quiet')) +
    notice + `<div class="lab-two"><section class="card">
      <h2>เปิดชุดฝึก</h2><label class="field">ไฟล์ชุดฝึก JSON<input id="room-package-file" type="file" accept=".json,application/json"></label>
      <p id="room-io-status" role="status">${esc(view.status)}</p>
      <form data-form="room-open-link"><label class="field">หรือนำลิงก์ห้องทดลองมาวาง<input name="link" id="room-join-link" type="text" maxlength="1200"></label>
      ${errorField}<button type="submit" class="btn secondary">ตรวจลิงก์</button></form>
    </section><section class="card"><h2>ห้องของฉัน</h2>${roomList(roomShelf(state).joined,'student')}</section></div>`;
}

function joinPreview(state,book) {
  const saved = joinedRoom(state,book.roomId);
  const other = saved ?? hostedRoom(state,book.roomId);
  const conflict = other && other.book.checksum !== book.checksum;
  return `<div class="lab-compact">${heading('ตรวจชุดก่อนเข้าห้อง')}</div>
    <section class="card lab-join"><h2>${esc(saved?.book.name ?? book.name)}</h2>
      <p>${codeLabel(book)} · ${book.questions.length} ข้อ</p>
      <p class="muted">ใช้ข้อมูลสมมติและสลับบทบาทได้ ระบบสุ่มรหัสให้โดยไม่ต้องกรอกชื่อ ผลอยู่ในเบราว์เซอร์และไม่ส่งอัตโนมัติ ใช้ฝึกเท่านั้น ไม่นำไปใช้สอบจริง</p>
      ${conflict ? '<p class="notice warning">รหัสห้องนี้ตรงกับห้องเดิม แต่ชุดฝึกคนละฉบับ ข้อมูลเดิมยังอยู่</p>'
        : saved ? goRoom('student',book,'เปิดห้องเดิม')
          : button('เริ่มฝึก ' + book.questions.length + ' ข้อ','room-join','btn primary','arrow',book.roomId)}
      ${!saved && !conflict ? '<p class="muted">ยังไม่ประเมิน · ความครอบคลุม 0.0% · ยังไม่มีประวัติในห้องนี้</p>' : ''}
      <details class="lab-outline"><summary>ดู CLO และระดับโจทย์</summary>${distribution(book)}</details>
      ${roomOutline(book)}${roomsLink('student')}</section>`;
}

function answers(book,turn) {
  const item = book.questions[turn.position];
  const percent = turn.answered / turn.positions.length * 100;
  const submitted = turn.kind === 'feedback';
  const correct = submitted && item.answer === turn.event.choice;
  return `<section class="card lab-question" aria-labelledby="room-question-heading"${submitted ? ' data-answer-review' : ''}>
    <div class="question-meta">${cloChip(item.clo)} ${badge(skillLabel(item.skillLevel),'violet')} <span>${esc(item.questionId)}</span></div>
    <p class="muted">รอบที่ ${turn.roundNumber} · ข้อที่ ${turn.answered + (submitted ? 0 : 1)} จาก ${turn.positions.length}</p>
    <progress aria-label="ความคืบหน้ารอบฝึก" value="${percent}" max="100"></progress>
    <h2 id="room-question-heading" tabindex="-1">${esc(item.title)}</h2><p class="question-stem">${esc(item.stem)}</p>
    ${submitted ? `<div class="feedback ${correct ? 'teal' : 'amber'}" id="room-feedback" data-feedback tabindex="-1">
      <h3>${correct ? 'ตอบถูกแล้ว' : 'ลองดูเหตุผลของข้อนี้'}</h3>
      <p>คำตอบที่เลือก ${letter(turn.event.choice)} · ${esc(item.choices[turn.event.choice])}</p>
      <p><strong>เฉลย ${letter(item.answer)}</strong> · ${esc(item.choices[item.answer])}</p><p>${esc(item.rationale)}</p></div>
      ${button(turn.answered === turn.positions.length ? 'ดูผลรอบนี้' : 'ไปข้อถัดไป','room-continue','btn primary','arrow',turn.token)}`
    : `<form data-form="room-answer" data-id="${esc(turn.token)}"><fieldset class="choice-list"><legend>เลือกคำตอบหนึ่งข้อ</legend>
      ${item.choices.map((choice,i) => `<label class="choice"><input type="radio" name="choice" value="${i}" required>
        <span class="letter">${letter(i)}</span><span>${esc(choice)}</span></label>`).join('')}</fieldset>${errorField}
      ${controls('<button type="submit" class="btn primary">ส่งคำตอบ</button>' +
        button('ข้ามข้อนี้','room-skip','btn secondary','',turn.token))}</form>`}</section>`;
}

function playerSummary(book,player) {
  const result = roomReport(book,[player]);
  const last = player.rounds.at(-1);
  const answered = last?.answers.filter(item => item.choice !== null) ?? [];
  const correct = answered.filter(item => item.choice === book.questions[item.position].answer).length;
  const canRepeat = player.rounds.length < ROOM_MAX_ROUNDS;
  const review = last && positionsFor(book,player.rounds,'review').length > 0;
  const exported = last ? JSON.stringify(makeRoomResult(book,player)) : '';
  return `<section class="card lab-results"><h2>${last ? 'ผลการฝึกในห้องนี้' : 'พร้อมเริ่มฝึก'}</h2>
    ${last ? `<p>รอบล่าสุด ${answered.length ? `ตอบถูก ${correct}/${answered.length} ข้อ` : 'ยังไม่มีคำตอบสำหรับประเมินผล'} · ข้าม ${last.answers.length - answered.length} ข้อ</p>` : ''}
    ${exported ? `<div class="lab-send"><p>บันทึกไฟล์แล้วส่งให้อาจารย์ด้วยตนเอง ระบบยังไม่ได้ส่งผลให้ใคร</p>
      ${button('บันทึกไฟล์ผล','room-save-result','btn primary','download',book.roomId)}</div>` : ''}
    ${controls(canRepeat ? button(last ? 'ฝึกซ้ำทั้งชุด' : 'เริ่มฝึก','room-start-round','btn secondary','arrow',String(player.rounds.length)) +
      (review ? button('ฝึกเฉพาะข้อพลาดหรือข้าม','room-review-round','btn quiet','',String(player.rounds.length)) : '')
      : '<p>ครบ 20 รอบแล้ว ยังบันทึกไฟล์ผลได้</p>')}
    ${metricsReport(result,false)}
    ${last ? `<details class="lab-outline"><summary>ประวัติ ${player.rounds.length} รอบ</summary>
      <ol>${player.rounds.map((round,i) => `<li><strong>รอบที่ ${i + 1}</strong><ul>${round.answers.map(event => {
        const item = book.questions[event.position];
        return `<li>${esc(item.questionId)} · ${esc(item.clo)} · ${esc(skillLabel(item.skillLevel))} ·
          ${event.choice === null ? 'ข้าม' : event.choice === item.answer ? 'ถูก' : 'ลองทบทวน'}</li>`;
      }).join('')}</ul></li>`).join('')}</ol></details>` : '<p>ประวัติว่าง เมื่อเริ่มส่งคำตอบจะแสดงผลของห้องที่นี่</p>'}

    ${exported && exported.length <= 4096 ? `<details class="lab-outline"><summary>คัดลอกข้อความผล</summary>
      <label class="field">ข้อความผล JSON<textarea id="room-result-text" rows="4" readonly>${esc(exported)}</textarea></label>
      ${button('คัดลอกข้อความผล','room-copy-result','btn secondary')}</details>` : ''}
  </section>`;
}

function playerView(room) {
  const {book,player} = room;
  const turn = roomTurn(room);
  return `<header class="lab-compact"><h1>${esc(book.name)}</h1><p>ห้องทดลอง · ผลไม่ถูกส่งอัตโนมัติ</p></header>` +
    (turn.kind === 'intro' || turn.kind === 'complete' ? playerSummary(book,player) : answers(book,turn)) +
    `<details class="lab-outline"><summary>ข้อมูลห้องและรหัสผู้เล่น</summary>
      <p>ห้อง ${codeLabel(book)} · รหัสผู้เล่น <span class="lab-code">${esc(player.playerId)}</span></p>${notice}</details>` + roomsLink('student');
}

function roomView(state,role,path,view,href) {
  if (role === 'faculty') {
    if (path === 'new') return createView(state,view);
    const room = hostedRoom(state,path);
    if (room) return hostView(room,view,href,state);
    if (path) return heading('ไม่พบห้องที่สร้างไว้','เปิดจากเบราว์เซอร์ที่สร้างห้อง',roomsLink(role));
    return heading('ห้องทดลอง','สร้างชุดฝึกและรับไฟล์ผลที่ผู้เล่นส่งกลับ',routeLink('faculty','rooms/new','สร้างห้อง','btn primary','plus')) +
      notice + `<section class="card"><h2>ห้องที่สร้างไว้</h2>${roomList(roomShelf(state).hosted,role)}</section>`;
  }
  if (path === 'preview' || path.startsWith('join/')) {
    try {
      const book = path === 'preview' ? view.preview : readRoomToken(path.slice(5));
      if (book) return joinPreview(state,book);
    } catch (error) {
      return heading('เปิดลิงก์ห้องไม่ได้',error.message,roomsLink(role));
    }
    return heading('ยังไม่ได้เลือกชุดฝึก','เลือกไฟล์ JSON จากอาจารย์อีกครั้ง',roomsLink(role));
  }
  const room = joinedRoom(state,path);
  if (room) return playerView(room);
  if (path) return heading('ไม่พบห้องที่เข้าร่วม','เปิดลิงก์หรือไฟล์ชุดฝึกอีกครั้งก่อนเริ่ม',roomsLink(role));
  return studentLibrary(state,view);
}

return { roomPickerRows, hostReport, roomView };
})();
const module28 = (() => {
const { roomPrint } = module21;
const { approvedRoomItems, makeRoomResult, readRoomJson, readRoomPackage, readRoomToken, RESULT_FILE_LIMIT, ROOM_DEFAULT_NAME, ROOM_FILE_LIMIT, ROOM_MAX_BATCH, ROOM_MAX_QUESTIONS, roomSample, roomUrl } = module8;
const { answerInRoom, checkRoomSpace, continueRoom, createHosted, hostedRoom, importRoomResults, joinRoom, joinedRoom, roomTurn, startRoomRound } = module7;
const { roomCsv } = module22;
const { createRoomActivity } = module29;
const { hostReport, roomPickerRows, roomView } = module30;







const forms = new Set(['room-create','room-open-link','room-open-result','room-answer']);
const actions = new Set([
  'room-sample','room-package','room-copy-link','room-copy-result','room-join','room-start-round',
  'room-review-round','room-skip','room-continue','room-save-result','room-confirm-results','room-csv','room-print','room-activity'
]);

function createRoomWorkspace(api) {
  const defaults = () => ({
    name:ROOM_DEFAULT_NAME,clo:'',skill:'',search:'',selected:new Map(),scope:'group',
    status:'',preview:null,batch:null,receipt:null
  });
  const view = defaults();
  let fileRequest = 0;
  const currentKey = () => api.route().role + '/' + api.route().id;

  function cancelRead() {
    fileRequest++;
    Object.assign(view,{status:'',scope:'group',batch:null,receipt:null});
  }

  function reset() {
    cancelRead();
    Object.assign(view,defaults());
  }

  function render(state,role,path) {
    return roomView(state,role,path,view,api.href());
  }

  function status(text) {
    view.status = text;
    const field = document.querySelector('#room-io-status');
    if (field) field.textContent = text;
  }

  function selectedSummary() {
    const count = document.querySelector('#room-selected-count');
    if (count) count.textContent = `เลือกแล้ว ${view.selected.size}/10 ข้อ`;
    const submit = document.querySelector('#room-create-submit');
    if (submit) submit.disabled = !view.selected.size;
  }

  function picker() {
    const area = document.querySelector('#room-picker-list');
    if (area) area.innerHTML = roomPickerRows(api.state(),view);
    selectedSummary();
  }

  function input(target) {
    if (target.id === 'room-name') view.name = target.value;
    if (target.id === 'room-filter-search') {
      view.search = target.value;
      picker();
    }
  }

  function showBatch(id,files) {
    view.batch = {id,files};
    view.receipt = null;
    view.status = 'ตรวจตัวอย่างก่อนยืนยัน';
    api.render();
    document.querySelector('#room-preview-heading')?.focus();
  }

  async function change(target) {
    if (target.id === 'room-filter-clo' || target.id === 'room-filter-skill') {
      view[target.id === 'room-filter-clo' ? 'clo' : 'skill'] = target.value;
      picker();
    }
    const questionId = target.dataset?.roomPick;
    if (questionId) {
      if (!target.checked) view.selected.delete(questionId);
      else if (view.selected.size >= ROOM_MAX_QUESTIONS && !view.selected.has(questionId)) {
        target.checked = false;
        api.notify('เลือกได้ไม่เกิน 10 ข้อ',true);
      } else view.selected.set(questionId,target.value);
      selectedSummary();
    }
    if (target.id === 'room-scope') {
      view.scope = target.value;
      const room = hostedRoom(api.state(),api.route().id);
      const report = document.querySelector('#room-host-report');
      if (room && report) {
        report.innerHTML = hostReport(room,view.scope,api.state());
        const notice = document.querySelector('#room-scope-status');
        if (notice) notice.textContent = view.scope === 'group' ? 'แสดงผลรวมของผู้ส่งผลแล้ว' : 'แสดงผลของ ' + view.scope + ' แล้ว';
      }
    }
    if (!['room-package-file','room-result-files'].includes(target.id)) return;
    const files = [...(target.files ?? [])];
    target.value = '';
    if (!files.length) return;
    const pending = ++fileRequest;
    const origin = currentKey();
    const stale = () => pending !== fileRequest || origin !== currentKey();
    status('กำลังอ่านไฟล์…');
    if (target.id === 'room-package-file' && api.route().role === 'student') {
      try {
        const book = readRoomPackage(await readRoomJson(files[0],ROOM_FILE_LIMIT));
        if (stale()) return;
        view.preview = book;
        api.go('student','preview');
      } catch (error) {
        if (!stale()) status(error.message);
      }
      return;
    }
    if (api.route().role !== 'faculty') return;
    const id = api.route().id;
    view.batch = view.receipt = null;
    // Remove the previous confirmation before reading any new batch.
    api.render();
    if (files.length > ROOM_MAX_BATCH) {
      status('เลือกได้ครั้งละไม่เกิน 20 ไฟล์ กรุณาแบ่งไฟล์แล้วลองอีกครั้ง');
      return;
    }
    const parsed = [];
    for (const file of files) {
      if (stale()) return;
      try { parsed.push({payload:await readRoomJson(file,RESULT_FILE_LIMIT)}); }
      catch (error) { parsed.push({error:error.message}); }
    }
    if (stale()) return;
    showBatch(id,parsed);
  }

  function commit(change) {
    return api.mutate(draft => {
      const result = change(draft);
      if (result !== false) checkRoomSpace(draft);
      return result;
    });
  }

  async function copy(selector) {
    const input = document.querySelector(selector);
    if (!input?.value) return;
    try {
      if (!globalThis.navigator?.clipboard?.writeText) throw Error();
      await globalThis.navigator.clipboard.writeText(input.value);
      api.notify('คัดลอกแล้ว');
    } catch {
      input.focus();
      input.select();
      api.notify('เลือกข้อความไว้แล้ว ใช้คำสั่งคัดลอกของเบราว์เซอร์');
    }
  }

  function previewBook(path) {
    if (path === 'preview') return view.preview;
    if (path.startsWith('join/')) return readRoomToken(path.slice(5));
    return null;
  }

  async function action(name,target) {
    const {role,id} = api.route();
    const origin = currentKey();
    const expected = target.dataset.id;
    if (name === 'room-sample' && role === 'faculty' && id === 'new') {
      view.selected = new Map(roomSample(approvedRoomItems(api.state())).map(item => [item.questionId,item.revisionId]));
      picker();
      return;
    }
    if (name === 'room-join' && role === 'student') {
      const book = previewBook(id);
      if (!book || book.roomId !== expected) throw Error('ชุดฝึกเปลี่ยนแล้ว กรุณาตรวจชุดก่อนยืนยัน');
      const commitResult = await commit(state => {
        const room = joinRoom(state,book);
        if (!room.player.rounds.length) startRoomRound(room,'all',0);
        return room.book.roomId;
      });
      if (origin === currentKey()) api.go('student',commitResult.result,'#room-question-heading');
      return;
    }
    if (role === 'faculty') {
      const room = hostedRoom(api.state(),id);
      if (!room) throw Error('ไม่พบห้องที่สร้างไว้ในเบราว์เซอร์นี้');
      if (name === 'room-activity') {
        const draft = createRoomActivity(api.state(),room,view.scope);
        if (!draft) throw Error('ขอบเขตที่เลือกยังไม่มีผลส่งกลับให้ใช้วางแผน');
        api.editActivity(draft,target);
      } else if (name === 'room-print') {
        api.print(roomPrint(room,view.scope));
      } else if (name === 'room-copy-link') {
        if (roomUrl(api.href(),room.book)) await copy('#room-share-link');
      } else if (name === 'room-package') {
        api.download(JSON.stringify(room.book,null,2),'application/json;charset=utf-8','MasteryOS-room-' + id + '.json');
      } else if (name === 'room-csv' && room.submissions.length) {
        api.download(roomCsv(room.book,room.submissions),'text/csv;charset=utf-8','MasteryOS-room-' + id + '.csv');
      } else if (name === 'room-confirm-results' && view.batch?.id === id) {
        const batch = view.batch.files;
        const imported = await commit(state => {
          const latest = hostedRoom(state,id);
          if (!latest) throw Error('ไม่พบห้อง กรุณาเปิดห้องแล้วตรวจไฟล์อีกครั้ง');
          return importRoomResults(latest,batch);
        });
        if (origin === currentKey()) {
          view.batch = null;
          view.receipt = {id,rows:imported.result.rows};
          status('');
          api.render();
          api.notify(imported.result.changed + ' ไฟล์ที่เพิ่มหรืออัปเดตผล' + (imported.saved ? 'แล้ว' : 'ในรอบนี้'));
        }
      }
      return;
    }
    const room = joinedRoom(api.state(),id);
    if (!room) throw Error('ยังไม่ได้ยืนยันเข้าห้องทดลอง');
    if (name === 'room-copy-result') {
      await copy('#room-result-text');
      return;
    }
    if (name === 'room-save-result') {
      if (roomTurn(room).kind !== 'complete') throw Error('ทำรอบฝึกให้จบก่อนบันทึกไฟล์ผล');
      api.download(JSON.stringify(makeRoomResult(room.book,room.player)),'application/json;charset=utf-8',
        'MasteryOS-result-' + id + '-' + room.player.playerId + '.json');
      return;
    }
    if (['room-start-round','room-review-round','room-skip','room-continue'].includes(name)) {
      await commit(state => {
        const latest = joinedRoom(state,id);
        if (name === 'room-skip') answerInRoom(latest,expected,null);
        else if (name === 'room-continue') continueRoom(latest,expected);
        else startRoomRound(latest,name === 'room-review-round' ? 'review' : 'all',Number(expected));
      });
      if (origin === currentKey()) {
        const next = roomTurn(joinedRoom(api.state(),id));
        api.go('student',id,next.kind === 'question' ? '#room-question-heading' : undefined);
      }
    }
  }

  async function submit(operation,form,value) {
    const {role,id} = api.route();
    const origin = currentKey();
    if (operation === 'room-create' && role === 'faculty' && id === 'new') {
      const refs = [...view.selected].map(([questionId,revisionId]) => ({questionId,revisionId}));
      const name = value('room-name');
      const result = await commit(state => createHosted(state,name,refs).book.roomId);
      if (origin === currentKey()) {
        view.selected.clear();
        api.go('faculty',result.result);
      }
    } else if (operation === 'room-open-link' && role === 'student') {
      const input = value('link').trim();
      let hash = input;
      if (!input.startsWith('#')) {
        try {
          const url = new URL(input);
          if (!['http:','https:'].includes(url.protocol)) throw Error();
          hash = url.hash;
        } catch { throw Error('วางลิงก์ห้องทดลองจากอาจารย์ หรือใช้ไฟล์ชุดฝึก JSON'); }
      }
      if (!hash.startsWith('#student/rooms/join/')) throw Error('ลิงก์นี้ไม่ใช่ลิงก์เข้าห้องทดลอง');
      const token = hash.slice('#student/rooms/join/'.length);
      readRoomToken(token);
      api.go('student','join/' + token);
    } else if (operation === 'room-open-result' && role === 'faculty' && hostedRoom(api.state(),id)) {
      const copied = value('result').trim();
      if (!copied || copied.length > 4096) throw Error('วางข้อความผล JSON ฉบับเต็ม หรือเลือกไฟล์ผลแทน');
      fileRequest++;
      let entry;
      try { entry = {payload:JSON.parse(copied)}; }
      catch { entry = {error:'อ่านข้อความผลไม่ได้ ลองคัดลอกข้อความฉบับเต็มอีกครั้ง'}; }
      showBatch(id,[entry]);
    } else if (operation === 'room-answer' && role === 'student') {
      const choice = value('choice');
      if (!/^[0-4]$/.test(choice)) throw Error('เลือกหนึ่งคำตอบก่อนส่ง หรือกดข้ามข้อนี้');
      await commit(state => answerInRoom(joinedRoom(state,id),form.dataset.id,Number(choice)));
      if (origin === currentKey()) api.go('student',id,'[data-feedback]');
    }
  }

  function prefill(questionId,revisionId) {
    const approved = approvedRoomItems(api.state()).some(item => item.questionId === questionId && item.revisionId === revisionId);
    if (!approved) throw Error('ข้อสอบเปลี่ยนฉบับแล้ว กรุณาเปิดรายการใหม่');
    Object.assign(view,{clo:'',skill:'',search:'',selected:new Map([[questionId,revisionId]])});
  }

  return {render,input,change,submit,action,cancelRead,reset,prefill,handlesAction:name => actions.has(name),handlesForm:name => forms.has(name)};
}

return { createRoomWorkspace };
})();
const module35 = (() => {
const { PLAN_PROFILES, PLAN_SCALE, PLAN_VOCAB } = module6;


const PLAN_LIMITS = Object.freeze({ characters:24000, lines:400, topics:24, name:160 });
const PLAN_MODEL = 'MinishLab Model2Vec potion-multilingual-128M';
const PLAN_EXAMPLES = Object.freeze([
  Object.freeze({
    id:'clo-example', name:'แผนตัวอย่าง PHARM 201 พร้อมรหัส CLO',
    text:`CLO 1 | การขนส่งผ่านเยื่อหุ้มเซลล์ | แบบจำลองปั๊ม X ขนส่งสาร M จากความเข้มข้นต่ำไปสูงเมื่อได้รับพลังงาน | กิจกรรม ทำนายผลเมื่อหยุดจ่ายพลังงาน
CLO 2 | ลำดับเวลากับการให้เหตุผลทางคลินิก | หากอาการสมมติเกิดก่อนใช้สาร SIM-A จะไม่ผ่านเกณฑ์ความสัมพันธ์ด้านเวลาที่โจทย์กำหนด | กิจกรรม วิเคราะห์ลำดับเหตุการณ์
CLO 3 | การคัดเลือกตามเงื่อนไข | ตัวเลือกต้องตรงเป้าหมาย M และไม่มีข้อยกเว้นตามตัวชี้วัด K | กิจกรรม เปรียบเทียบทางเลือกสมมติ`
  }),
  Object.freeze({
    id:'semantic-example', name:'แผนตัวอย่าง PHARM 201 ให้โมเดลเสนอ CLO',
    text:`หน่วยการเปรียบเทียบทางเลือก: ต้องตรงเป้าหมาย M และประเมินได้ภายใน 3 หน่วยเวลา กิจกรรมเลือกทางเลือกที่ผ่านทั้งสองเงื่อนไข
หน่วยการแปลผล: ตัวชี้วัด J ต้องลดลงอย่างน้อย 4 คะแนนจึงถือว่าถึงเกณฑ์ กิจกรรมเปรียบเทียบค่าก่อนและหลัง
หน่วยการส่งสัญญาณ: ตัวรับ R ส่งสัญญาณได้ต่อเมื่อทั้งเส้นทาง A และ B ทำงาน กิจกรรมทำนายผลเมื่อปิดเส้นทางหนึ่ง`
  })
]);

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const separator = '\u2581';
const maxTokenLength = 32;
let vocabulary;

function loadVocabulary() {
  if (vocabulary) return vocabulary;
  const table = new Map();
  for (const row of PLAN_VOCAB.split(/\r?\n/)) {
    if (!row) continue;
    const split = row.lastIndexOf(':');
    const token = row.slice(0,split);
    const code = row.slice(split + 1);
    if (!token || code.length !== (PLAN_PROFILES.length + 1) * 2 || /[^A-Za-z0-9_-]/.test(code)) {
      throw Error('อ่านชุดเวกเตอร์ของแผนการสอนไม่ได้');
    }
    const values = new Int16Array(PLAN_PROFILES.length + 1);
    for (let i = 0; i < values.length; i++) {
      const value = alphabet.indexOf(code[2 * i]) * 64 + alphabet.indexOf(code[2 * i + 1]);
      values[i] = i === 0 ? value : value - 2048;
    }
    table.set(token,values);
  }
  vocabulary = table;
  return table;
}

// Minimum-cost complete unigram segmentation. A one-character fallback only covers an unknown character.
function segment(text,table) {
  const costs = new Float64Array(text.length + 1);
  const lengths = new Uint8Array(text.length);
  for (let start = text.length - 1; start >= 0; start--) {
    let best = Infinity;
    for (let length = Math.min(maxTokenLength,text.length - start); length >= 1; length--) {
      const token = table.get(text.slice(start,start + length));
      if (!token && length !== 1) continue;
      const cost = (token?.[0] ?? 2500) + costs[start + length];
      if (cost < best) {
        best = cost;
        lengths[start] = length;
      }
    }
    costs[start] = best;
  }
  return lengths;
}

function rankPlanText(text) {
  if (typeof text !== 'string' || text.length > PLAN_LIMITS.characters) throw Error('ข้อความเกินขนาดที่จำแนกได้');
  const chunks = text.normalize('NFKC').toLowerCase().match(/[a-z]+|[\u0e00-\u0e4e]+/g);
  const relevantLength = chunks?.reduce((sum,word) => sum + word.length,0) ?? 0;
  const sums = new Int32Array(PLAN_PROFILES.length);
  let tokens = 0;
  let knownLength = 0;
  if (relevantLength) {
    const table = loadVocabulary();
    const input = separator + chunks.join(separator);
    const lengths = segment(input,table);
    for (let start = 0; start < input.length; start += lengths[start]) {
      const piece = input.slice(start,start + lengths[start]);
      const value = table.get(piece);
      if (!value || piece === separator) continue;
      tokens++;
      knownLength += piece.replaceAll(separator,'').length;
      for (let i = 0; i < sums.length; i++) sums[i] += value[i + 1];
    }
  }
  const ranking = PLAN_PROFILES.map((profile,index) => ({
    ...profile,similarity:tokens ? sums[index] / (PLAN_SCALE * tokens) : null
  })).sort((a,b) => b.similarity - a.similarity);
  return {model:PLAN_MODEL, tokens, knownLength, relevantLength, ranking};
}

return { PLAN_LIMITS, PLAN_MODEL, PLAN_EXAMPLES, rankPlanText };
})();
const module36 = (() => {
const { CLOS } = module3;
const { PLAN_PROFILES } = module6;
const { PLAN_LIMITS, rankPlanText } = module35;




const administrative = /^(?:ข้อมูล(?:ผู้สอน|ติดต่อ)|ชื่อ(?:ผู้สอน|อาจารย์|รายวิชา)|รายละเอียดผู้สอน|อาจารย์ผู้สอน|ผู้สอน|ห้องเรียน|สถานที่เรียน|วันหยุด|กำหนดวันหยุด|หัวกระดาษ|แผนการสอน|ปฏิทิน|รายวิชา|instructor|contact|course\s+(?:title|code)|room|holiday|header|syllabus)(?:\b|[\s:：]|(?=[\u0e00-\u0e4e])|$)/i;
const administrativeTask = /^(?:(?:ให้(?:นักศึกษา|ผู้เรียน)|นักศึกษา|ผู้เรียน)\s*)?(?:(?:วางแผน|ชี้แจง|กำหนด|ตรวจสอบ|ติดตาม|ประเมิน)\s*){0,2}(?:การส่ง(?:รายงาน|งาน|การบ้าน)|กำหนดส่ง(?:งาน|รายงาน)|การเข้าชั้นเรียน|ตารางสอบ|การลงทะเบียน)/i;
const courseOperations = /เช(?:็ก|็ค|ค)\s*ชื่อ|ลงชื่อเข้า(?:ชั้น|เรียน)|ชั่วโมง(?:เข้า)?เรียน|เวลา(?:เข้า|ออก)ชั้นเรียน|เวลาเข้า(?:เรียน|ห้องเรียน)|บันทึกเวลา(?=\s*(?:เข้าเรียน|เรียน|เข้าออก|[.!;]?$))|(?:ตาราง|กำหนด(?:การ)?)ส่ง(?:เอกสาร|รายงาน|งาน|การบ้าน)|(?:เตรียม|รวบรวม|ส่ง)เอกสารประกอบการ(?:เรียน|สอน)|\b(?:attendance|class hours|submission schedule|timesheet)\b/i;
const taskBoundary = /\s+[–—-]\s+|[;；]|(?:และ|พร้อมทั้ง|รวมทั้ง|แล้ว(?:จึง)?)\s*(?=(?:ให้ผู้เรียน|ให้นักศึกษา|เช(?:็ก|็ค|ค)\s*ชื่อ|บันทึก|วิเคราะห์|ติดตาม|ประเมิน|ตรวจสอบ|อธิบาย|เปรียบเทียบ|ชี้แจง|จัดตาราง))/i;
const tableLabel = /^(?:สัปดาห์(?:ที่)?|บทที่|หน่วย|รหัส|CLO|หัวข้อ(?:การสอน)?|รายละเอียด|เนื้อหา|กิจกรรม|เงื่อนไข|week|unit|chapter|topic|content|details|activity|conditions?)$/i;
const continuation = /^(?:(?:กติกา|เงื่อนไข|รายละเอียด|เกณฑ์|สาระสำคัญ|เนื้อหา|ตัวอย่าง|condition|criteria|rule|details?|content|example)(?:\s*[:：]|\s+)|กิจกรรม\s*|(?:activity|exercise)\s*[:：]|\s*(?:หาก|เมื่อ|ถ้า|ตัวชี้วัด|if\b|when\b|marker\b))/i;
const detailLabel = /^(?:กติกา|เงื่อนไข|รายละเอียด|เกณฑ์|สาระสำคัญ|เนื้อหา|ตัวอย่าง|condition|criteria|rule|details?|content|example)(?:\s*[:：]\s*|\s+)/i;
const activityLabel = /(?:^|\s)(?:กิจกรรม(?:คือ)?\s*[:：]?\s*|(?:activity|exercise)\s*[:：]\s*)/i;
const headingMarker = /^(?:สัปดาห์(?:ที่)?\s*\d*|บทที่\s*\d+|หน่วย(?:ที่\s*\d+)?|หัวข้อ(?:ที่\s*\d+)?|(?:week|unit|chapter|topic)\b\s*\d*)\s*[:：.\-–]?\s{0,}/i;
const leadingClo = /^CLO\s*([123])(?![a-z0-9])\s*[:：.\-–]?\s{0,}/i;
const domain = /เยื่อหุ้ม|กลไกการออกฤทธิ์|ขนส่งสาร|ปั๊ม|ความเข้มข้น|ตัวรับ|เอนไซม์|ส่งสัญญาณ|ปฏิกิริยา|เภสัชบำบัด|ทางคลินิก|ลำดับเวลา|ลำดับเหตุการณ์|อาการ|หลักฐาน|ตัวชี้วัด|สัญญาณจะหาย|แปลผล|ผลก่อนและหลัง|คัดเลือกตามเงื่อนไข|เปรียบเทียบทางเลือก|เป้าหมาย\s*[a-z]\b|ติดตามผล|\b(?:membrane|pump|receptor|enzyme|signall?ing|clinical|symptoms?|causality|timeline|biomarker|marker|assay|pharmacotherapy|therapeutic|treatment\s+options?|eligibility|drug\s+interaction|compare\s+(?:the\s+)?options?|monitoring\s+plan|sim-[a-z0-9]+)\b/i;

const objectiveStart = /^(?:ให้(?:นักศึกษา|ผู้เรียน)|นักศึกษา(?:ฝึก|จัดกลุ่ม|อธิบาย|ประเมิน|เลือก)|ฝึก|อธิบาย|ศึกษา|ประเมิน|ชี้แจง|จัดกิจกรรม|วิเคราะห์|เปรียบเทียบ|จำแนก|ระบุ)/i;
const plainHeading = /^(?:การ|ความ|กลไก|หลักการ|แนวคิด|บทนำ|พื้นฐาน|ข้อจำกัด|หลักฐาน)/;
const mechanisticAgent = /ตัวรับ|สารกระตุ้น|เอนไซม์|เยื่อหุ้ม|ตัวขนส่ง|\breceptor\b|\bagonist\b|\benzyme\b|\bmembrane\b/i;
const mechanisticContext = /ตอบสนอง|กระตุ้น|จำนวนตัวรับ|จับ|ส่งสัญญาณ|ขนส่ง|เซลล์|ปริมาณ|สารตั้งต้น|\b(?:binding|response|cells?|signall?ing)\b/i;
const reasoningEvidence = /หลักฐาน|สมมติฐาน|บันทึกเหตุการณ์|ข้อมูล(?:เพิ่ม|ไม่ครบ|ขัดแย้ง)|ความน่าเชื่อถือ|สรุปสาเหตุ|\b(?:evidence|hypothesis|causality)\b/i;
const reasoningAction = /ประเมิน|ชั่งน้ำหนัก|สนับสนุน|ขัดแย้ง|เปรียบเทียบ|จำแนก|สรุป|เพิ่มเติม|เหตุการณ์|\b(?:assess|evaluate|support|contradict)\b/i;
const decisionAction = /เปรียบเทียบ|จัดลำดับ|คัดเลือก|เลือก|\b(?:compare|rank|select)\b/i;
const decisionOptions = /ทางเลือก|แผนดำเนินงาน|แผนติดตาม|\b(?:options?|plans?)\b/i;
const decisionContext = /เป้าหมาย|เงื่อนไข|เกณฑ์|ข้อจำกัด|ทรัพยากร|\b(?:goals?|criteria|constraints?)\b/i;
const mechanismTopic = /โมเลกุล|ระดับเซลล์|วิถีสัญญาณ|การส่งสัญญาณ|การถ่ายทอดสัญญาณ|โครงสร้างสาร|ช่องไอออน|การขนส่ง|ความเข้มข้น|เซลล์ตอบสนอง|การออกฤทธิ์/i;
const mechanismVerb = /อธิบาย|เชื่อมโยง|ทำนาย|คาดการณ์|อิทธิพล|ส่งผล|เปลี่ยนแปลง|เพิ่มขึ้น|ลดลง|ออกฤทธิ์|กระตุ้น/i;
const evidenceTopic = /ข้อมูล|หลักฐาน|สมมติฐาน|กรณีศึกษา|บันทึก|เหตุการณ์|ลำดับเวลา|ผลตรวจ|ข้อสรุป|การตีความ/i;
const evidenceVerb = /ประเมิน|พิจารณา|วิเคราะห์|แยกแยะ|ตรวจสอบ|ชั่งน้ำหนัก|อนุมาน|เรียงลำดับ|ระบุ|สืบหา/i;
const decisionVerb = /เลือก|ตัดสินใจ|กำหนด|วางแผน|จัดลำดับ|เสนอแนวทาง|เปรียบเทียบ|คัดเลือก/i;
const decisionTarget = /ทางเลือก|แนวทาง|แผน|วิธีดำเนินการ|การดำเนินการ|การกระทำ|ติดตาม|ขั้นตอนถัดไป|ขั้นตอนต่อไป|วิธีติดตาม/i;
const followup = /แผนติดตาม|กำหนด(?:สิ่ง|ตัวชี้วัด|รายการ|ช่วงเวลา|ความถี่).*ติดตาม|ติดตาม(?:ผล|การตอบสนอง)/i;
const purpose = /(?:เพื่อ(?:ที่จะ|ให้)?|ก่อน(?:ที่จะ)?|แล้ว(?:จึง|ให้)?)\s*(?=(?:เลือก|ตัดสินใจ|กำหนด|วางแผน|จัดลำดับ|เสนอแนวทาง|คัดเลือก))/i;
const parallelObjectives = /(?:และ|รวมทั้ง|พร้อมทั้ง)\s*(?=(?:อธิบาย|วิเคราะห์|ประเมิน|เลือก|ตัดสินใจ|วางแผน|กำหนด|เสนอแนวทาง))/i;

const purposeReason = [
  'เน้นอธิบายการเปลี่ยนแปลงหรือกลไกระดับโมเลกุลและเซลล์',
  'เน้นพิจารณาหลักฐาน เหตุการณ์ หรือข้อสรุป',
  'เน้นเลือกการกระทำตามเงื่อนไขหรือวางแผนติดตาม'
];

function objectiveEvidence(text) {
  const decision = decisionVerb.test(text) &&
    ((decisionTarget.test(text) && decisionContext.test(text)) || followup.test(text) || /(?:เลือก|ตัดสินใจ).*(?:แนวทาง|วิธีดำเนินการ|ขั้นตอนถัดไป)/.test(text));
  const mechanism = mechanismVerb.test(text) && (mechanismTopic.test(text) || mechanisticAgent.test(text) && mechanisticContext.test(text));
  const reasoning = evidenceVerb.test(text) && evidenceTopic.test(text) &&
    (reasoningEvidence.test(text) || /ลำดับ|เหตุการณ์|ข้อสรุป|ผลตรวจ|กรณีศึกษา/.test(text));
  return [mechanism,reasoning,decision];
}

function objectiveFocus(parts) {
  const instructional = [parts.title,...parts.conditions,...parts.activities].filter(text =>
    objectiveStart.test(text) || objectiveEvidence(text).some(Boolean));
  const main = instructional.find(text => purpose.test(text));
  if (main) {
    const target = main.split(purpose).at(-1);
    if (objectiveEvidence(target)[2]) return {index:2,target};
  }
  const clauses = instructional.flatMap(text => {
    const goal = text.split(/(?:โดยใช้|โดยอาศัย|จากข้อมูลเกี่ยวกับ|จากบริบท)/i)[0];
    return goal.split(parallelObjectives);
  });
  const indexes = new Set();
  for (const clause of clauses) {
    const signals = objectiveEvidence(clause);
    if (signals[2] && /^\s*(?:ให้(?:นักศึกษา|ผู้เรียน)\s*)?(?:ฝึก\s*)?(?:เลือก|ตัดสินใจ|กำหนด|วางแผน|จัดลำดับ|คัดเลือก|เสนอแนวทาง)/i.test(clause)) {
      indexes.add(2);
    } else {
      for (let i = 0; i < signals.length; i++) if (signals[i]) indexes.add(i);
    }
  }
  return indexes.size > 1 ? {mixed:true} : {index:[...indexes][0]};
}

function semanticContext(text) {
  return [
    mechanisticAgent.test(text) && mechanisticContext.test(text) ? .48 : 0,
    reasoningEvidence.test(text) && reasoningAction.test(text) ? .24 : 0,
    decisionAction.test(text) && decisionOptions.test(text) && decisionContext.test(text) ? .24 : 0
  ];
}

function isCourseOperation(text) {
  return administrativeTask.test(text) || courseOperations.test(text);
}

function isLearningTask(text) {
  return objectiveEvidence(text).some(Boolean) ||
    (domain.test(text) && /บันทึก|วัด|อธิบาย|วิเคราะห์|ตีความ|เปรียบเทียบ|ติดตามผล/.test(text));
}

function planClo(value) {
  const match = typeof value === 'string' && value.trim().match(/^CLO\s*([123])$/i);
  return match ? CLOS[Number(match[1]) - 1].id : null;
}

function stripDecoration(value) {
  return value.replace(/[\uFF01-\uFF5E]/g,char => char.normalize('NFKC')).replace(/[๐-๙]/g,digit => String(digit.charCodeAt(0) - 0xE50))
    .trim().replace(/^(?:#{1,6}\s+|[-*•]\s+|\d+[.)]\s+)/,'');
}

function groupsOf(lines) {
  const groups = [];
  const omitted = [];
  let group;
  let separated = false;
  for (const [index,raw] of lines.entries()) {
    const text = stripDecoration(raw);
    if (!text) {
      separated = true;
      continue;
    }
    const columns = text.split(/[|\t]/).map(column => column.trim()).filter(Boolean);
    const adminLine = administrativeTask.test(text) && !text.split(taskBoundary)
      .some(task => !isCourseOperation(task.trim()) && isLearningTask(task));
    if (administrative.test(text) || adminLine || (columns.length > 1 && columns.every(column => tableLabel.test(column)))) {
      omitted.push({number:index + 1,text:raw,reason:'administrative'});
      group = undefined;
      continue;
    }
    const contextual = continuation.test(text) || /^(?:ในแบบจำลอง|โดยใช้|แบบจำลอง|ผลที่สังเกต|รายละเอียด)/.test(text);
    const starts = leadingClo.test(text) || headingMarker.test(text) || /[|\t]/.test(text) ||
      (!contextual && /^[^:：]{2,130}[:：](?!\/)/.test(text));
    const prefixOnly = group?.entries.every(entry => !entry.text.replace(headingMarker,'').replace(leadingClo,'').trim());
    const hasObjective = group?.entries.some(entry => objectiveStart.test(entry.text));
    const titleLike = plainHeading.test(text) && text.length < 105 && !factTitle(text);
    const opensObjective = objectiveStart.test(text) && !contextual &&
      (hasObjective || (group?.titleLike && group.entries.length > 1));
    const startsParagraph = !contextual && (separated || (!group?.structured && !group?.titleLike));
    if (!group || (!prefixOnly && (starts || opensObjective || startsParagraph ||
      (titleLike && group.titleLike) || (!group.structured && factTitle(text))))) {
      group = {entries:[],structured:starts,titleLike};
      groups.push(group);
    }
    group.entries.push({index,text});
    separated = false;
  }
  return {groups,omitted};
}

function factTitle(text) {
  const receptor = /^ตัวรับ\s*([A-Z][A-Z0-9-]*)\s*จับ/i.exec(text);
  const enzyme = /^เอนไซม์\s*([A-Z][A-Z0-9-]*)\s*เปลี่ยน/i.exec(text);
  const signal = /^เมื่อ\s*ปิด\s*([A-Z][A-Z0-9-]*)\s*สัญญาณ/i.exec(text);
  return receptor ? 'การจับของตัวรับ ' + receptor[1] : enzyme ? 'การเปลี่ยนสารด้วยเอนไซม์ ' + enzyme[1]
    : signal ? 'การส่งสัญญาณเมื่อปิด ' + signal[1] : '';
}

function unpack(group) {
  let title = '';
  const conditions = [];
  const activities = [];
  const clos = new Set();
  for (const entry of group.entries) {
    const fields = entry.text.replace(headingMarker,'').split(/[|\t]/).map(field => field.trim()).filter(Boolean);
    for (let field of fields) {
      for (const match of field.matchAll(/\bCLO\s*([123])(?![a-z0-9])/gi)) clos.add(planClo(match[0]));
      field = field.replace(leadingClo,'').trim();
      if (!field) continue;
      const activity = activityLabel.exec(field);
      if (activity) {
        const instruction = field.slice(activity.index + activity[0].length).trim();
        if (instruction) activities.push(instruction);
        field = field.slice(0,activity.index).trim();
      }
      if (!field) continue;
      if (!title) title = factTitle(field);
      if (!title && !continuation.test(field)) {
        const separator = /[:：](?!\/)|\s+(?=(?:แบบจำลองปั๊ม|หากอาการ|ตัวชี้วัด\s|ตัวรับ\s|ต้องตรงเป้าหมาย|(?:rule|condition)\s*[:：]))/i.exec(field);
        title = (separator ? field.slice(0,separator.index) : field).trim();
        field = separator ? field.slice(separator.index + separator[0].length).trim() : '';
      }
      if (field) conditions.push(field.replace(detailLabel,''));
    }
  }
  return {title,conditions:conditions.filter(Boolean),activities,statedClos:[...clos]};
}

function analyzeObjectives(parts,structured) {
  if (parts.statedClos.length) return suggest(parts,structured);
  const fields = [parts.title,...parts.conditions,...parts.activities];
  if (!fields.some(isCourseOperation)) return suggest(parts,structured);

  const keep = text => text.split(taskBoundary).map(clause => clause.trim()).filter(clause => clause && !isCourseOperation(clause));
  const titleParts = keep(parts.title);
  const conditions = parts.conditions.flatMap(keep);
  const activities = parts.activities.flatMap(keep);
  // A subject label can give context, but cannot supply the learning goal of an administrative task.
  const titleHasTask = titleParts.some(text =>
    (objectiveStart.test(text) || /^(?:บันทึก|กำหนด|วัด|ติดตาม)/.test(text)) && isLearningTask(text));
  if (![...conditions,...activities].some(isLearningTask) && !titleHasTask)
    return {inferred:null,suggestion:null,issue:'administrative'};
  return suggest({...parts,title:titleParts.join(' '),conditions,activities},structured);
}

function suggest(parts,structured) {
  const basis = [parts.title,...parts.conditions,...parts.activities].join('\n');
  const vector = rankPlanText(basis);
  const objective = objectiveFocus(parts);
  const strengths = semanticContext(objective.target ?? basis);
  if (objective.index !== undefined) strengths[objective.index] += .34;
  const target = objective.target && rankPlanText(objective.target);
  const focused = new Map(target ? target.ranking.map(item => [item.key,item.similarity]) : []);
  const ranking = vector.ranking.map(item => {
    const similarity = focused.size ? item.similarity * .4 + (focused.get(item.key) ?? 0) * .6 : item.similarity;
    return {...item,similarity,supportedSimilarity:similarity + strengths[Number(item.clo.slice(-1)) - 1]};
  }).sort((a,b) => b.supportedSimilarity - a.supportedSimilarity);
  const [top] = ranking;
  const rival = ranking.find(item => item.clo !== top.clo);
  const relevant = domain.test(basis) || strengths.some(Boolean);
  if (objective.mixed && relevant) return {inferred:null,suggestion:null,issue:'multiple-clo'};
  // Corroborate the best cross-CLO separation with recognized course language. Scores are not probabilities.
  const strong = relevant && vector.tokens >= 2 && vector.knownLength >= vector.relevantLength * .55 &&
    top.similarity >= (objective.index === undefined ? .28 : .16) &&
    top.supportedSimilarity - rival.supportedSimilarity >= .12 &&
    (objective.index === undefined || Number(top.clo.slice(-1)) - 1 === objective.index);
  const inferred = strong ? {clo:top.clo,profileKey:top.key,
    reason:purposeReason[objective.index] ?? 'เชื่อมใจความในแผนกับหัวข้อการเรียนรู้ที่ใกล้เคียง'} : null;
  const stated = parts.statedClos;
  if (!relevant) return {inferred,suggestion:null,issue:structured ? 'out-of-scope' : 'unrecognized'};
  if (stated.length > 1) return {inferred,suggestion:null,issue:'multiple-clo'};
  if (stated.length === 1) {
    const clo = stated[0];
    const profile = vector.ranking.find(item => item.clo === clo);
    return {inferred,suggestion:{clo,profileKey:profile.key,basis:'stated'},issue:inferred && inferred.clo !== clo ? 'conflict' : null};
  }
  return {
    inferred,suggestion:inferred && {...inferred,basis:'model'},
    issue:inferred ? null : 'ambiguous'
  };
}

function choosePlanMatch(topic,confirmed) {
  if (topic.issue === 'out-of-scope') return null;
  if (!confirmed) return !topic.issue && topic.suggestion ? {...topic.suggestion,confirmed:false} : null;
  const clo = planClo(confirmed.clo);
  if (!clo) return null;
  const matching = confirmed.profileKey
    ? PLAN_PROFILES.find(profile => profile.key === confirmed.profileKey && profile.clo === clo)
    : rankPlanText([topic.title,...topic.conditions,...topic.activities].join('\n')).ranking.find(profile => profile.clo === clo);
  return matching ? {clo,profileKey:matching.key,basis:'teacher',confirmed:true} : null;
}

function analyzeTeachingPlan(text,{sourceName = ''} = {}) {
  const response = {sourceName,text,topics:[],omitted:[],errors:[]};
  const reject = (code,message) => ({...response,errors:[{code,message}]});
  if (typeof text !== 'string' || typeof sourceName !== 'string') return reject('invalid-input','กรุณาระบุชื่อและเนื้อหาแผนเป็นข้อความ');
  if (text.length > PLAN_LIMITS.characters || sourceName.length > PLAN_LIMITS.name)
    return reject('size-limit','ชื่อไฟล์หรือแผนยาวเกินขนาดที่รองรับ แบ่งแผนเป็นส่วนก่อนนำเข้า');
  const lines = text.split(/\r\n?|\n/);
  if (lines.length > PLAN_LIMITS.lines) return reject('line-limit','แผนมีบรรทัดมากเกินไป แบ่งแผนเป็นส่วนก่อนนำเข้า');
  const {groups,omitted} = groupsOf(lines);
  const topics = [];
  for (const group of groups) {
    const first = group.entries[0].index;
    const last = group.entries.at(-1).index;
    const sourceLines = lines.slice(first,last + 1).map((line,index) => ({number:first + index + 1,text:line}));
    const parts = unpack(group);
    if (!parts.title && !parts.conditions.length && !parts.activities.length && !parts.statedClos.length) {
      omitted.push(...sourceLines.map(line => ({...line,reason:'administrative'})));
      continue;
    }
    const matching = analyzeObjectives(parts,group.structured);
    if (matching.issue === 'unrecognized' || matching.issue === 'administrative') {
      omitted.push(...sourceLines.map(line => ({...line,reason:matching.issue})));
      continue;
    }
    if (topics.length === PLAN_LIMITS.topics) return reject('topic-limit','แผนมีหัวข้อมากเกินไป แบ่งแผนเป็นส่วนก่อนนำเข้า');
    topics.push({
      id:'line-' + (first + 1),...parts,...matching,
      source:{name:sourceName,startLine:first + 1,endLine:last + 1,text:lines.slice(first,last + 1).join('\n'),lines:sourceLines}
    });
  }
  return {...response,topics,omitted:omitted.sort((a,b) => a.number - b.number),
    errors:topics.length ? [] : [{code:'no-topics',message:'ยังไม่พบหัวข้อที่ใช้ได้ ลองเติมชื่อหน่วย กติกา หรือผลลัพธ์ที่ต้องการให้นักศึกษาอธิบาย'}]};
}

return { planClo, choosePlanMatch, analyzeTeachingPlan };
})();
const module37 = (() => {
const { validateQuestion } = module4;
const { choosePlanMatch } = module36;



const PLAN_DRAFT_SOURCE = 'ร่างจากแผนการสอนแบบจำลอง';

const code = '([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)';
const rule = terms => terms.join(' ').replace(/\s+/g,' ').trim().replace(/[.!。]+$/,'');
const expression = (pattern,text) => new RegExp('^' + pattern + '$','i').exec(text);

function transport(text) {
  const parts = expression(`(?:ใน)?(?:แบบจำลอง)?\\s*ปั๊ม\\s*${code}\\s*ขนส่ง(?:สาร)?\\s*${code}\\s*จาก(?:ความเข้มข้น)?ต่ำ\\s*ไป(?:ยัง)?(?:ความเข้มข้น)?สูง\\s*(?:เมื่อ(?:ได้รับ|มี|ใช้)|โดยใช้|ต้องใช้)พลังงาน`,text)
    ?? expression(`(?:the )?pump ${code} (?:moves|transports) (?:solute|substance) ${code} (?:uphill|from low to high concentration) (?:using|with|when supplied with) energy`,text);
  if (!parts) return null;
  const [,pump,material] = parts;
  return {
    prompt:`เมื่อหยุดจ่ายพลังงานให้ปั๊ม ${pump} การขนส่งสาร ${material} ด้วยปั๊มนี้จะเป็นอย่างไรตามแบบจำลอง?`,
    choices:[
      'ปั๊มหันไปขนส่งจากความเข้มข้นสูงไปต่ำทันที',
      'ปั๊มยังขนส่งจากความเข้มข้นต่ำไปสูงได้เท่าเดิม',
      'การขนส่งจากความเข้มข้นต่ำไปสูงที่อาศัยพลังงานในแบบจำลองนี้หยุด',
      'ปั๊มขนส่งจากต่ำไปสูงได้ต่อเพียงเพราะความเข้มข้นต่างกัน',
      'ต้องกลับทิศความเข้มข้นก่อน จึงจะทราบผลของการหยุดจ่ายพลังงาน'
    ],
    answer:2,
    rationale:`การขนส่งสาร ${material} จากต่ำไปสูงด้วยปั๊ม ${pump} เป็นขั้นที่อาศัยพลังงานตามกติกา เมื่อหยุดจ่ายพลังงาน ขั้นนั้นจึงดำเนินต่อไม่ได้`
  };
}

function timeline(text) {
  const parts = expression(`(?:หาก|ถ้า|เมื่อ)อาการ(?:สมมติ)?เกิด\\s*(ก่อน|หลัง)\\s*(?:เริ่ม)?ใช้(?:สาร)?\\s*${code}\\s*(?:จะ)?\\s*(ไม่)?ผ่านเกณฑ์(?:ความสัมพันธ์ด้าน)?เวลา(?:ที่(?:โจทย์|แผน)กำหนด)?`,text)
    ?? expression(`if (?:the )?(?:fictional )?symptoms? (?:begin|begins|occurs?|start|starts) (before|after) (?:using|taking) ${code},? (?:the case )?(?:does )?(not )?(?:meets?|passes?) (?:the )?(?:timing|temporal) (?:criterion|rule)`,text);
  if (!parts) return null;
  const [,timing,agent,negative] = parts;
  const order = /^(ก่อน|before)$/i.test(timing) ? 'ก่อน' : 'หลัง';
  return {
    prompt:`ในกรณีสมมติ บันทึกพบว่าอาการเริ่ม${order}ใช้ ${agent} ข้อสรุปใดตรงกับเกณฑ์ด้านเวลาที่ให้ไว้?`,
    choices:[
      'ผ่านเกณฑ์ความสัมพันธ์ด้านเวลาของโจทย์ ข้อมูลนี้ยังสรุปสาเหตุไม่ได้',
      'ไม่ผ่านเกณฑ์ความสัมพันธ์ด้านเวลาของโจทย์ จึงใช้ลำดับนี้สนับสนุนความสัมพันธ์ด้านเวลาไม่ได้',
      'ลำดับเวลานี้ยืนยันได้ทันทีว่าสารเป็นสาเหตุของอาการ',
      'เกณฑ์ด้านเวลาใช้ไม่ได้จนกว่าจะทราบว่าอาการรุนแรงเพียงใด',
      'เพียงพบอาการและการใช้สารอยู่ในบันทึกเดียวกันก็เพียงพอ โดยไม่ต้องดูว่าอะไรเกิดก่อน'
    ],
    answer:negative ? 1 : 0,
    rationale:`อาการเริ่ม${order}ใช้ ${agent} กติกานี้จึงจัดว่า${negative ? 'ไม่ผ่าน' : 'ผ่าน'}เกณฑ์ด้านเวลา ลำดับเวลาอย่างเดียวใช้ยืนยันสาเหตุไม่ได้`
  };
}

function chooseByCriteria(text) {
  const k = expression(`(?:ตัวเลือก)?ต้องตรง(?:กับ)?เป้าหมาย\\s*${code}\\s*และไม่มีข้อยกเว้นตามตัวชี้วัด\\s*${code}`,text);
  if (k) {
    const [,goal,marker] = k;
    return {
      prompt:'ในบันทึกของแต่ละทางเลือก ข้อใดมีข้อมูลยืนยันว่าผ่านทั้งสองเงื่อนไข?',
      choices:[
        `ตรงเป้าหมาย ${goal} แต่มีข้อยกเว้นตามตัวชี้วัด ${marker}`,
        `ไม่ตรงเป้าหมาย ${goal} และไม่มีข้อยกเว้นตามตัวชี้วัด ${marker}`,
        `ไม่ตรงเป้าหมาย ${goal} และมีข้อยกเว้นตามตัวชี้วัด ${marker}`,
        `ตรงเป้าหมาย ${goal} และไม่มีข้อยกเว้นตามตัวชี้วัด ${marker}`,
        `ตรงเป้าหมาย ${goal} แต่ยังไม่ทราบว่ามีข้อยกเว้นตามตัวชี้วัด ${marker} หรือไม่`
      ],
      answer:3,
      rationale:`ต้องตรวจว่าตรงเป้าหมาย ${goal} และไม่มีข้อยกเว้นตามตัวชี้วัด ${marker} ทั้งสองอย่าง การขาดผลตรวจข้อยกเว้นยังไม่พอยืนยันว่าผ่าน`
    };
  }
  const match = expression(`(?:ตัวเลือก)?ต้องตรง(?:กับ)?เป้าหมาย\\s*${code}\\s*และ(?:ต้อง)?ประเมิน(?:ได้)?(?:ภายใน|ไม่เกิน)\\s*(\\d+)\\s*(หน่วยเวลา|นาที|ชั่วโมง|วัน)`,text)
    ?? expression(`(?:the )?option must match goal ${code} and (?:be assessed|allow assessment) within (\\d+) (time units?|minutes?|hours?|days?)`,text);
  if (!match) return null;
  const [,goal,amount,unit] = match;
  const limit = Number(amount);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 10000) return null;
  return {
    prompt:'ข้อใดตรงตามเป้าหมายและผ่านเกณฑ์เวลาในการประเมินพร้อมกัน?',
    choices:[
      `ตรงเป้าหมาย ${goal} ประเมินได้ใน ${limit + 1} ${unit}`,
      `ตรงเป้าหมาย ${goal} ประเมินได้ใน ${limit} ${unit}`,
      `ไม่ตรงเป้าหมาย ${goal} ประเมินได้ใน ${limit} ${unit}`,
      `ตรงเป้าหมาย ${goal} แต่ยังไม่ทราบว่าจะประเมินได้เมื่อใด`,
      `ไม่ตรงเป้าหมาย ${goal} ประเมินได้ใน ${limit + 1} ${unit}`
    ],
    answer:1,
    rationale:`ต้องตรงเป้าหมาย ${goal} และประเมินได้ไม่เกิน ${limit} ${unit} ประเมินที่ ${limit} ${unit} ยังอยู่ในเกณฑ์ ส่วน ${limit + 1} ${unit} เกินเกณฑ์`
  };
}

function interpretMarker(text) {
  const parts = expression(`ตัวชี้วัด\\s*${code}\\s*ต้อง(ลด|เพิ่ม)(?:ลง|ขึ้น)?อย่างน้อย\\s*(\\d+)\\s*คะแนน(?:จึงถือว่าถึงเกณฑ์)?`,text)
    ?? expression(`marker ${code} must (decrease|increase) by at least (\\d+) points?(?: to (?:meet|pass) the (?:criterion|target))?`,text);
  if (!parts) return null;
  const [,marker,direction,amount] = parts;
  const minimum = Number(amount);
  if (minimum < 1 || minimum > 10000) return null;
  const sign = /^(ลด|decrease)$/i.test(direction) ? -1 : 1;
  const change = sign === -1 ? 'ลดลง' : 'เพิ่มขึ้น';
  const baseline = minimum + 8;
  const boundary = baseline + sign * minimum;
  return {
    prompt:`ตัวชี้วัด ${marker} เริ่มที่ ${baseline} คะแนน ผลที่วัดซ้ำข้อใดถึงเกณฑ์พอดี?`,
    choices:[baseline + sign * (minimum - 1),baseline - sign * minimum,baseline - sign * (minimum + 1),baseline - sign * (minimum + 2),boundary]
      .map(value => value + ' คะแนน'),
    answer:4,
    rationale:`จาก ${baseline} เป็น ${boundary} คะแนน เท่ากับ${change} ${minimum} คะแนนพอดี จึงอยู่ที่ขอบเกณฑ์ตามโจทย์`
  };
}

function signal(text) {
  const closed = expression(`เมื่อ\\s*ปิด\\s*${code}\\s*สัญญาณ\\s*จะหายไป`,text);
  if (closed) {
    const [,component] = closed;
    return {
      prompt:`ถ้าทดลองปิด ${component} ตามกติกา ต้องคาดว่าจะสังเกตผลอย่างไร?`,
      choices:['สัญญาณคงเดิม','สัญญาณจะหายไป','สัญญาณเพิ่มขึ้น','สัญญาณลดลงแต่ยังตรวจพบ',
        'จะทราบผลได้เฉพาะเมื่อเปิดส่วนที่ปิดกลับคืนก่อน'],
      answer:1,
      rationale:`แผนระบุว่าการปิด ${component} ทำให้สัญญาณหายไป กรณีนี้จึงคาดว่าจะตรวจไม่พบสัญญาณตามแบบจำลอง`
    };
  }
  const parts = expression(`ตัวรับ\\s*${code}\\s*ส่งสัญญาณได้ต่อเมื่อ\\s*ทั้ง(?:เส้นทาง)?\\s*${code}\\s*(?:และ|กับ)(?:เส้นทาง)?\\s*${code}\\s*(?:ทำงาน|เปิดอยู่)`,text)
    ?? expression(`(?:receptor )${code} signals only (?:when|if) both pathways ${code} and ${code} (?:are active|work)`,text);
  if (!parts) return null;
  const [,receptor,first,second] = parts;
  if (first.toUpperCase() === second.toUpperCase()) return null;
  return {
    prompt:`ถ้าปิดเส้นทาง ${first} โดยที่เส้นทาง ${second} ยังทำงาน ตัวรับ ${receptor} จะส่งสัญญาณได้หรือไม่?`,
    choices:[
      `ไม่ส่งสัญญาณ เพราะเส้นทาง ${first} กับ ${second} ทำงานไม่ครบทั้งสองเส้นทาง`,
      `ส่งสัญญาณได้ตามเดิม เพราะเส้นทาง ${second} ยังทำงาน`,
      `ส่งสัญญาณลดลงแต่ยังมีสัญญาณ เพราะเหลือเส้นทางทำงานหนึ่งเส้นทาง`,
      `ส่งสัญญาณได้เมื่อปิดเส้นทาง ${second} เพิ่มอีกเส้นทาง`,
      `ยังสรุปไม่ได้ เพราะกติกาไม่ได้ระบุว่าต้องใช้ทั้งสองเส้นทาง`
    ],
    answer:0,
    rationale:`กติกากำหนดให้เส้นทาง ${first} และ ${second} ทำงานทั้งคู่ เมื่อ ${first} ถูกปิด การที่ ${second} ยังทำงานอยู่เพียงเส้นทางเดียวจึงไม่พอ`
  };
}

function checklist(text) {
  const match = /^(?:ตัวเลือก)?ต้อง\s*(.{4,150}?)\s*(?:และ|พร้อมทั้ง)\s*(.{4,150})$/.exec(text);
  if (!match) return null;
  const [,one,two] = match;
  if (/และ|พร้อมทั้ง|หรือ/.test(two) || /(?:บางข้อ|อย่างใดอย่างหนึ่ง|ข้อยกเว้นอื่น)/.test(text) || one === two) return null;
  const first = `เงื่อนไข «${one}»`;
  const second = `เงื่อนไข «${two}»`;
  return {
    prompt:'บันทึกใดเพียงพอให้เลือกทางเลือกตามกติกาที่ระบุ?',
    choices:[
      `ผ่าน${first} แต่ไม่ผ่าน${second}`,
      `ไม่ผ่าน${first} แต่ผ่าน${second}`,
      `ผ่าน${first} และ${second}`,
      `ไม่ผ่านทั้ง${first} และ${second}`,
      `ผ่าน${first} แต่ยังไม่มีข้อมูลของ${second}`
    ],
    answer:2,
    rationale:`กติกาเชื่อม ${first} กับ ${second} ด้วยเงื่อนไขว่าต้องผ่านทั้งคู่ จึงต้องมีข้อมูลยืนยันทั้งสองข้อก่อนเลือก`
  };
}

function conditional(text) {
  const clauses = text.match(/(?:หาก|ถ้า)/g);
  if (clauses?.length > 1) return null;
  const supported = /(?:^|[\s.!])(?:หาก|ถ้า|เมื่อ)\s*(.{3,160}?)\s*((?:การส่งสัญญาณ|สัญญาณ|ผลตอบสนอง|การตอบสนอง)[^.!]{0,60}?)\s*จะ\s*(.{3,150})$/.exec(text);
  const match = /^(?:หาก|ถ้า|เมื่อ)\s*(.{4,200}?)\s*(?:แล้วให้|จะ|จึงให้)\s*(.{4,220})$/.exec(text)
    ?? /^if (.{4,200}?),? then (.{4,220})$/i.exec(text);
  if (!match && !supported) return null;
  const condition = supported ? supported[1].trim() : match[1];
  const consequence = supported ? supported[2].trim() + 'จะ' + supported[3] : match[2];
  if (/มิฉะนั้น|ยกเว้น|\bunless\b|\botherwise\b/i.test(text)) return null;
  return {
    prompt:`กรณีสมมตินี้เข้าเงื่อนไข «${condition}» ตามข้อมูลในแผน ข้อใดสรุปได้จากกติกา?`,
    choices:[
      `«${consequence}» ตามเงื่อนไขที่พบ`,
      `สรุปผลตรงข้ามกับ «${consequence}» เพราะเข้าเงื่อนไข`,
      'ต้องรอให้เงื่อนไขเปลี่ยนเป็นไม่จริงก่อนจึงใช้กติกาได้',
      'เมื่อพบผลตามกติกาแล้ว ให้ย้อนสรุปได้เสมอว่าเงื่อนไขนี้เป็นสาเหตุเดียว',
      'ใช้ผลตามกติกานี้ได้กับทุกกรณี แม้ยังไม่ได้ตรวจว่าเข้าเงื่อนไขหรือไม่'
    ],
    answer:0,
    rationale:`แผนกำหนดผล «${consequence}» เมื่อเข้าเงื่อนไข «${condition}» กรณีนี้จึงใช้กติกาได้ การสลับเงื่อนไขกับผลหรือใช้กับกรณีอื่นต้องมีข้อมูลเพิ่ม`
  };
}

function receptorBinding(text) {
  const parts = expression(`(?:ในแบบจำลอง\\s*)?ตัวรับ\\s*${code}\\s*จับ(?:กับ)?สาร\\s*${code}\\s*เท่านั้น`,text);
  if (!parts) return null;
  const [,receptor,substance] = parts;
  return {
    prompt:`ถ้านำสาร ${substance} และสารสมมติชนิดอื่นมาทดสอบแยกกัน ผลการจับกับตัวรับ ${receptor} แบบใดสอดคล้องกับกติกา?`,
    choices:[`จับได้เฉพาะสาร ${substance}`,`จับได้เฉพาะสารอื่นที่ไม่ใช่ ${substance}`,
      'จับได้กับสารที่นำมาทดสอบทุกชนิด','ไม่จับกับสารชนิดใดเลย','จับได้เฉพาะเมื่อนำสารต่างชนิดมาผสมกัน'],
    answer:0,
    rationale:`คำว่า “เท่านั้น” จำกัดการจับของตัวรับ ${receptor} ไว้ที่สาร ${substance} การนำสารอื่นมาทดสอบจึงไม่เปลี่ยนข้อจำกัดนี้`
  };
}

function enzymeChange(text) {
  const parts = expression(`(?:ในแบบจำลอง\\s*)?เอนไซม์\\s*${code}\\s*เปลี่ยนสาร\\s*${code}\\s*เป็น(?:สาร)?\\s*${code}`,text);
  if (!parts) return null;
  const [,enzyme,input,output] = parts;
  if (input.toUpperCase() === output.toUpperCase()) return null;
  return {
    prompt:`ในแบบจำลอง ถ้าสาร ${input} พบเอนไซม์ ${enzyme} ที่ทำงานได้ ควรมองหาผลการเปลี่ยนสารแบบใด?`,
    choices:[`เปลี่ยน ${output} กลับเป็น ${input} เป็นหลัก`,`เกิดสาร ${output} จากสาร ${input}`,
      `ยังไม่มีการเปลี่ยนสารเพราะ ${input} เป็นผลผลิตอยู่แล้ว`,'เกิดสารอื่นที่กติกาไม่ได้กล่าวถึง',
      'เอนไซม์เปลี่ยนตัวเองเป็นผลผลิตโดยสารตั้งต้นไม่เปลี่ยน'],
    answer:1,
    rationale:`กติกากำหนดทิศทางจากสาร ${input} ไปเป็นสาร ${output} เมื่อเอนไซม์ ${enzyme} ทำงาน จึงควรมองหาสาร ${output} เป็นผลผลิต`
  };
}

const patterns = {
  transport, receptor:receptorBinding, enzyme:enzymeChange, signal, timeline, interpret:interpretMarker, criteria:chooseByCriteria,
  compare:chooseByCriteria, goal:chooseByCriteria, monitor:chooseByCriteria,
  cause:timeline
};
const decisionProfiles = new Set(['criteria','compare','goal','monitor']);

function draftPlanQuestion(topic,confirmed) {
  const evidence = topic.source;
  const match = choosePlanMatch(topic,confirmed);
  if (!match) return {status:'needs-input',evidence,match,message:'กรุณาทวนหัวข้อและยืนยัน CLO ก่อนร่างข้อสอบ'};
  if (!topic.title || !topic.conditions.length) {
    return {status:'needs-input',evidence,match,message:'เติมชื่อหัวข้อและกติกาหรือเงื่อนไขที่ใช้ตัดสินคำตอบ'};
  }
  const basis = rule(topic.conditions);
  const specialist = Object.hasOwn(patterns,match.profileKey) ? patterns[match.profileKey](basis) : null;
  const generic = decisionProfiles.has(match.profileKey) ? checklist(basis) : conditional(basis);
  const item = specialist ?? generic;
  if (!item) return {status:'needs-input',evidence,match,message:'ระบุกรณี เงื่อนไข และผลที่สรุปได้ให้ชัดก่อนร่างข้อสอบ'};
  const template = specialist ? match.profileKey : decisionProfiles.has(match.profileKey) ? 'checklist' : 'conditional';
  const multi = decisionProfiles.has(match.profileKey);
  const direct = specialist && ['receptor','enzyme'].includes(template);
  const skillLevel = multi ? '3' : direct ? '1' : '2';
  const skillSuggestion = {level:skillLevel,reason:multi ? 'ตรวจหลายเงื่อนไขก่อนเลือกทางเลือก' :
    direct ? 'ระบุหลักการหรือทิศทางจากข้อเท็จจริงที่ระบุ' : template === 'interpret' ? 'คำนวณผลและเทียบกับเกณฑ์ในสถานการณ์' : 'ใช้กติกาที่ระบุเพื่อสรุปผลของสถานการณ์'};
  const question = {
    skillLevel,skillSuggestion,title:topic.title,clo:match.clo,stem:'ใช้กติกาในแผนนี้\n' + basis + '\n\n' + item.prompt,
    choices:item.choices,answer:item.answer,rationale:item.rationale,source:PLAN_DRAFT_SOURCE
  };
  if (question.title.length > 100 || question.stem.length > 1200 || question.rationale.length > 1000
    || question.choices.some(choice => choice.length > 350) || validateQuestion(question).length) {
    return {status:'needs-input',evidence,match,message:'เนื้อหาไม่พอดีกับแบบแก้ข้อสอบ กรุณาปรับถ้อยคำหรือแยกกติกาเป็นหัวข้อย่อย'};
  }
  return {status:'draft',question,evidence,match,template,
    check:{context:basis,prompt:item.prompt,expected:item.choices[item.answer]}};
}

return { PLAN_DRAFT_SOURCE, draftPlanQuestion };
})();
const module34 = (() => {
const { mastery } = module4;
const { PLAN_PROFILES } = module6;
const { PLAN_EXAMPLES, PLAN_LIMITS, PLAN_MODEL, rankPlanText } = module35;
const { analyzeTeachingPlan, choosePlanMatch } = module36;
const { PLAN_DRAFT_SOURCE, draftPlanQuestion } = module37;






const teachingEngine = Object.freeze({
  examples:PLAN_EXAMPLES, limits:PLAN_LIMITS, model:PLAN_MODEL, draftSource:PLAN_DRAFT_SOURCE,
  profiles:Object.freeze(PLAN_PROFILES.map(profile => Object.freeze({...profile}))),
  rank:rankPlanText, analyze:analyzeTeachingPlan, draft:draftPlanQuestion, advise:recommendTeaching
});

const activities = {
  transport:['วาดทิศทางการขนส่ง','ให้วาดลูกศรจากต้นทางไปปลายทาง แล้วทำเครื่องหมายตรงจุดที่อาศัยพลังงาน'],
  receptor:['เทียบการจับตัวรับกับการตอบสนอง','แยกหลักฐานการจับตัวรับออกจากหลักฐานการตอบสนอง แล้วชี้ว่าข้อมูลใดรองรับข้อสรุปแต่ละข้อ'],
  enzyme:['ทำแผนภาพการเปลี่ยนสาร','วางสารตั้งต้น ขั้นที่อาศัยเอนไซม์ และผลที่สังเกตได้ตามลำดับ'],
  signal:['วาดวงจรสัญญาณ','ให้ปิดทีละเส้นทางบนแผนภาพและอธิบายว่าเงื่อนไขการส่งสัญญาณยังครบหรือไม่'],
  timeline:['เรียงเส้นเวลา','เขียนเวลาเริ่มใช้และเวลาเริ่มอาการบนเส้นเดียวกัน แล้วเทียบกับเกณฑ์ด้านเวลา'],
  evidence:['จัดหลักฐานตามข้อสรุป','ให้แยกข้อมูลที่สนับสนุนข้อสรุป ข้อมูลที่คัดค้าน และข้อมูลที่ยังต้องหา'],
  interpret:['เทียบค่าก่อนและหลัง','ให้หาทิศทางและขนาดของการเปลี่ยนแปลง แล้วนำผลไปเทียบกับเกณฑ์ในโจทย์'],
  cause:['แยกเหตุออกจากความสัมพันธ์','ให้ยกคำอธิบายทางเลือกและระบุหลักฐานที่จะแยกคำอธิบายเหล่านั้นออกจากกัน'],
  criteria:['ทำตารางผ่านเกณฑ์','ทำช่องตรวจแต่ละเงื่อนไข แล้วระบุว่าทางเลือกใดผ่าน ตกเกณฑ์ หรือยังขาดข้อมูล'],
  compare:['เทียบทางเลือกทีละคู่','ให้เลือกสองทางเลือกมาเปรียบเทียบ แล้วชี้เงื่อนไขที่ทำให้ผลการตัดสินใจต่างกัน'],
  goal:['แยกเป้าหมายกับข้อจำกัด','ให้เขียนเป้าหมายก่อน แล้วคัดทางเลือกที่ขัดข้อจำกัดและอธิบายเหตุผลที่เลือกตัวที่เหลือ'],
  monitor:['วางจุดตรวจซ้ำ','ระบุสิ่งที่จะวัด สัญญาณที่ต้องทบทวนแผน และเงื่อนไขที่ยังต้องการข้อมูลเพิ่ม']
};

function metrics(result,unit) {
  return {
    unit,correct:result.correct,assessed:result.assessed,eligible:result.available,
    masteryPct:result.percent,coveragePct:result.available ? result.assessed / result.available * 100 : null
  };
}

function topicResults(state,ids,clo,refs,unit) {
  if (!refs.length) return null;
  const selected = new Map();
  for (const ref of refs) {
    if (typeof ref?.questionId !== 'string' || typeof ref?.revisionId !== 'string')
      throw Error('ระบุรหัสข้อสอบและฉบับที่เชื่อมกับหัวข้อให้ครบ');
    if (!selected.has(ref.questionId)) selected.set(ref.questionId,new Set());
    selected.get(ref.questionId).add(ref.revisionId);
  }
  const questions = state.questions.filter(question =>
    selected.get(question.id)?.has(question.activeRevisionId) &&
    question.revisions.some(revision => revision.id === question.activeRevisionId && revision.clo === clo));
  // Filter the bank, then use the same latest-current-revision and pooling rules as the rest of the app.
  const result = mastery({...state,questions},ids).byClo.find(item => item.id === clo);
  return {...metrics(result,unit),linkedQuestions:selected.size,currentQuestions:questions.length};
}

function teachingMode(counts) {
  const {assessed,eligible,correct,masteryPct,coveragePct} = counts;
  if (!assessed) return {
    mode:'unassessed',reason:eligible ? 'ยังไม่มีคำตอบจากข้อสอบฉบับปัจจุบัน จึงยังประเมินความเข้าใจไม่ได้'
      : 'ยังไม่มีข้อสอบฉบับปัจจุบันในขอบเขตนี้ให้ประเมิน'
  };
  if (correct === assessed && assessed === eligible) return {
    mode:'complete',reason:'ตอบถูกทุกข้อที่ประเมินและมีคำตอบครอบคลุมชุดข้อสอบฉบับปัจจุบัน'
  };
  if (masteryPct < 80) return {
    mode:'review',reason:'มีคำตอบที่คลาดเคลื่อนในข้อที่ประเมินแล้ว ควรดูเหตุผลในคำตอบก่อนเลือกว่าต้องทบทวนตรงไหน'
  };
  if (assessed < 3 || coveragePct < 50) return {
    mode:'sparse',reason:'ผลที่ประเมินแล้วอยู่ในระดับดี แต่ยังมีคำตอบไม่พอสำหรับสรุปครอบคลุมทั้ง CLO'
  };
  return {
    mode:'reinforce',reason:'คำตอบส่วนใหญ่ถูกแล้ว ลองตรวจส่วนที่ยังไม่ได้ประเมินหรือยังมีคำตอบคลาดเคลื่อน'
  };
}

const openChecks = {
  transport:'อธิบายว่าทิศทางและการใช้พลังงานสัมพันธ์กันอย่างไร ถ้าเปลี่ยนเงื่อนไขหนึ่งข้อ จะอธิบายผลต่างอย่างไร?',
  receptor:'อธิบายว่าหลักฐานการจับตัวรับกับหลักฐานการตอบสนองบอกอะไรต่างกัน และต้องดูข้อมูลใดเพื่อแยกสองอย่างนี้?',
  enzyme:'วาดลำดับการเปลี่ยนสารและอธิบายว่าข้อมูลใดช่วยบอกว่าขั้นไหนอาศัยเอนไซม์?',
  signal:'อธิบายว่าเส้นทางใดจำเป็นต่อการส่งสัญญาณ และจะตรวจจุดใดก่อนเมื่อผลในแบบจำลองต่างจากที่คาด?',
  timeline:'อธิบายว่าลำดับเหตุการณ์ช่วยบอกอะไรได้บ้าง และต้องขอหลักฐานใดเพิ่มก่อนสรุปเหตุ?',
  evidence:'เลือกข้อมูลหนึ่งชิ้นที่ช่วยชั่งน้ำหนักข้อสรุป แล้วอธิบายว่าข้อมูลแบบใดจะทำให้เปลี่ยนข้อสรุป?',
  interpret:'อธิบายว่าจะใช้ค่าก่อนและหลังของตัวชี้วัดเทียบกับเกณฑ์อย่างไร และถ้าขาดค่าใดค่าหนึ่ง ข้อสรุปจะเปลี่ยนอย่างไร?',
  cause:'เสนอคำอธิบายอีกแบบหนึ่ง แล้วระบุว่าข้อมูลใดจะช่วยแยกคำอธิบายทั้งสอง?',
  criteria:'อธิบายว่าตรวจเงื่อนไขใดก่อน ถ้าข้อมูลขาดหนึ่งเงื่อนไขจะชะลอหรือปรับการตัดสินใจอย่างไร?',
  compare:'เลือกเกณฑ์ที่ช่วยแยกสองทางเลือกได้ชัดที่สุด แล้วอธิบายว่าจะเปลี่ยนการเลือกเมื่อเงื่อนไขใดเปลี่ยน?',
  goal:'อธิบายว่าเป้าหมายกับข้อจำกัดมีผลต่อการจัดลำดับทางเลือกต่างกันอย่างไร?',
  monitor:'อธิบายว่าสัญญาณแบบใดทำให้ทบทวนแผนติดตาม และต้องการข้อมูลอะไรเพิ่มก่อนตัดสินใจ?'
};

function topicGuidance(counts) {
  if (!counts?.eligible) return {
    mode:'collect',reason:'หัวข้อนี้ยังไม่มีข้อที่อนุมัติและเชื่อมไว้ จึงยังไม่มีผลเฉพาะหัวข้อ',
    task:'เริ่มด้วยคำถามปลายเปิดของหัวข้อนี้เพื่อเก็บข้อมูลตั้งต้น'
  };
  if (!counts.assessed) return {
    mode:'collect',reason:'หัวข้อนี้มีข้อที่ใช้ประเมินได้แล้ว แต่ยังไม่มีคำตอบในขอบเขตที่เลือก',
    task:'ให้ผู้เรียนลองอธิบายเหตุผลจากกติกาของหัวข้อนี้ก่อนเก็บคำตอบเพิ่ม'
  };
  const unit = counts.unit === 'question' ? 'ข้อ' : 'คู่ผู้เรียน–ข้อสอบ';
  const sample = counts.assessed <= 2 ? ` ข้อมูลจาก ${counts.assessed} ${unit}นี้ใช้เป็นเบาะแสเฉพาะข้อที่ลอง` : '';
  const reason = `หัวข้อนี้ถูกล่าสุด ${counts.correct}/${counts.assessed} ${unit}${sample}`;
  if (counts.correct < counts.assessed) return {
    mode:'review',reason,
    task:'ชวนผู้เรียนอธิบายขั้นที่คลาดเคลื่อนในหัวข้อนี้ แล้วเทียบเหตุผลกับอีกกรณีในแบบจำลอง'
  };
  return {
    mode:'compare',reason,
    task:'ให้ผู้เรียนอธิบายเหตุผลที่ใช้ในหัวข้อนี้ แล้วลองนำไปใช้กับกรณีที่เปลี่ยนเงื่อนไขหนึ่งอย่าง'
  };
}

function recommendTeaching(state,topic,{match,scope,questionRefs = []} = {}) {
  const confirmed = match && choosePlanMatch(topic,match);
  const evidence = topic.source;
  if (!confirmed) return {status:'needs-input',evidence,message:'กรุณายืนยัน CLO ของหัวข้อนี้ก่อนดูคำแนะนำ'};
  const known = new Set(state.students.map(student => student.id));
  let ids;
  if (scope?.kind === 'cohort') ids = [...known];
  if (scope?.kind === 'learner' && known.has(scope.studentId)) ids = [scope.studentId];
  if (!ids?.length) return {status:'needs-input',evidence,message:'เลือกกลุ่มที่มีผู้เรียนหรือรหัสผู้เรียนจำลองที่มีในระบบ'};
  const unit = scope.kind === 'cohort' ? 'student-question-pair' : 'question';
  const result = mastery(state,ids).byClo.find(item => item.id === confirmed.clo);
  const counts = metrics(result,unit);
  const topicEvidence = topicResults(state,ids,confirmed.clo,questionRefs,unit);
  const decision = teachingMode(counts);
  const [name,task] = activities[confirmed.profileKey];
  const guidance = topicGuidance(topicEvidence);
  const anchor = topic.conditions[0] || topic.title;
  const roleTask = scope.kind === 'cohort'
    ? 'ให้ตอบสั้น ๆ เป็นรายคนก่อนคุยร่วมกัน เพื่อเห็นวิธีคิดที่ต่างกัน'
    : 'ให้ผู้เรียนอธิบายกับอาจารย์โดยใช้คำของตนเอง';
  return {
    status:'ready',evidence,match:confirmed,scope:{kind:scope.kind,...(scope.kind === 'learner' ? {studentId:ids[0]} : {}),learners:ids.length},
    cloEvidence:counts,topicEvidence,topicGuidance:guidance,mode:decision.mode,reason:decision.reason,
    activity:{
      name,anchor,fromPlan:[...topic.activities],steps:[guidance.task,task,
        ...topic.activities.map(instruction => 'ใช้กิจกรรมจากแผน “' + instruction + '”'),roleTask],
      check:{context:anchor,prompt:openChecks[confirmed.profileKey],expected:null}
    },
    review:'คำแนะนำใช้ข้อมูลจำลองและเกณฑ์สาธิต อาจารย์ตรวจหลักฐานและเลือกกิจกรรมก่อนปรับแผน'
  };
}

return { teachingEngine, recommendTeaching };
})();
const module38 = (() => {
const { PLAN_LIMITS } = module35;


const PLAN_FILE_LIMIT = 5 * 1024 * 1024;
const PLAN_PDF_PAGES = 40;
const xmlLimit = 1024 * 1024;
const docEntry = 'word/document.xml';
const wordNamespaces = new Set([
  'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
  'http://purl.oclc.org/ooxml/wordprocessingml/main'
]);
const invalidZip = () => Error('อ่าน DOCX ไม่ได้ ไฟล์อาจเสียหายหรือถูกล็อก ลองคัดลอกข้อความมาวาง');
const utf8 = bytes => new TextDecoder('utf-8',{fatal:true}).decode(bytes);

function findDocument(bytes) {
  const view = new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  const u16 = at => view.getUint16(at,true);
  const u32 = at => view.getUint32(at,true);
  let end = bytes.length - 22;
  for (; end >= Math.max(0,bytes.length - 65557); end--) {
    if (u32(end) === 0x06054b50 && end + 22 + u16(end + 20) === bytes.length) break;
  }
  if (end < Math.max(0,bytes.length - 65557) || u16(end + 4) || u16(end + 6) ||
    u16(end + 8) !== u16(end + 10) || u32(end + 12) + u32(end + 16) !== end) throw invalidZip();
  const start = u32(end + 16);
  let cursor = start;
  let file;
  for (let i = 0; i < u16(end + 10); i++) {
    if (cursor + 46 > end || u32(cursor) !== 0x02014b50) throw invalidZip();
    const nameEnd = cursor + 46 + u16(cursor + 28);
    const next = nameEnd + u16(cursor + 30) + u16(cursor + 32);
    if (next > end) throw invalidZip();
    const name = bytes.subarray(cursor + 46,nameEnd);
    if (name.length === docEntry.length && String.fromCharCode(...name) === docEntry) {
      if (file || u16(cursor + 34)) throw invalidZip();
      file = {flags:u16(cursor + 8), method:u16(cursor + 10), crc:u32(cursor + 16),
        compressed:u32(cursor + 20), size:u32(cursor + 24), offset:u32(cursor + 42)};
    }
    cursor = next;
  }
  if (!file || cursor !== end || file.flags & 0x2041 || ![0,8].includes(file.method)
    || file.compressed > PLAN_FILE_LIMIT || file.offset + 30 > start || u32(file.offset) !== 0x04034b50) throw invalidZip();
  if (file.size > xmlLimit) throw Error('ข้อความภายใน DOCX ใหญ่เกิน 1 MB กรุณาแบ่งเอกสาร');
  const at = file.offset;
  const nameStart = at + 30;
  const dataStart = nameStart + u16(at + 26) + u16(at + 28);
  if (dataStart + file.compressed > start || u16(at + 26) !== docEntry.length ||
    String.fromCharCode(...bytes.subarray(nameStart,nameStart + docEntry.length)) !== docEntry ||
    u16(at + 6) !== file.flags || u16(at + 8) !== file.method ||
    (!(file.flags & 8) && (u32(at + 14) !== file.crc || u32(at + 18) !== file.compressed || u32(at + 22) !== file.size))) throw invalidZip();
  return {...file,data:bytes.subarray(dataStart,dataStart + file.compressed)};
}

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ -1) >>> 0;
}

async function xmlBytes(bytes) {
  const entry = findDocument(bytes);
  let output = entry.data;
  if (entry.method === 8) {
    let stream;
    try { stream = new DecompressionStream('deflate-raw'); }
    catch { throw Error('เบราว์เซอร์นี้เปิด DOCX แบบบีบอัดไม่ได้ ลองคัดลอกข้อความมาวาง'); }
    const reader = new Blob([entry.data]).stream().pipeThrough(stream).getReader();
    output = new Uint8Array(entry.size);
    let offset = 0;
    try {
      while (true) {
        const {value,done} = await reader.read();
        if (done) break;
        if (offset + value.length > output.length) {
          await reader.cancel();
          throw invalidZip();
        }
        output.set(value,offset);
        offset += value.length;
      }
    } finally { reader.releaseLock(); }
    if (offset !== entry.size) throw invalidZip();
  }
  if (output.length !== entry.size || crc32(output) !== entry.crc) throw invalidZip();
  return output;
}

function documentText(xml,parse = text => new DOMParser().parseFromString(text,'application/xml')) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw invalidZip();
  const doc = parse(xml);
  const root = doc.documentElement;
  if (root?.localName !== 'document' || !wordNamespaces.has(root.namespaceURI) || doc.getElementsByTagName('parsererror').length) throw invalidZip();
  const children = node => [...node.children].filter(child => wordNamespaces.has(child.namespaceURI));
  const paragraph = node => children(node).map(child => {
    if (child.localName === 't') return child.textContent;
    if (child.localName === 'tab') return '\t';
    if (['br','cr'].includes(child.localName)) return '\n';
    if (['r','hyperlink','ins','sdt','sdtContent','smartTag','fldSimple'].includes(child.localName)) return paragraph(child);
    return '';
  }).join('');
  function blocks(node) {
    return children(node).flatMap(child => {
      if (child.localName === 'p') return [paragraph(child)];
      if (child.localName === 'tbl') return children(child).filter(row => row.localName === 'tr').map(row =>
        children(row).filter(cell => cell.localName === 'tc').map(cell => blocks(cell).join(' ')).join(' | '));
      if (['sdt','sdtContent','ins'].includes(child.localName)) return blocks(child);
      return [];
    });
  }
  const body = children(root).find(child => child.localName === 'body');
  if (!body) throw invalidZip();
  return blocks(body).join('\n');
}

async function readDocx(bytes,parse) {
  try { return documentText(utf8(await xmlBytes(bytes)),parse); }
  catch (error) {
    if (/[\u0e00-\u0e7f]/.test(error.message)) throw error;
    throw invalidZip();
  }
}

const readerFolder = './';
let reader;

function embeddedUrl(id) {
  const node = document.getElementById(id);
  if (!node) return null;
  const data = Uint8Array.from(atob(node.textContent.trim()),letter => letter.charCodeAt(0));
  return URL.createObjectURL(new Blob([data],{type:'text/javascript'}));
}

async function loadPdfReader() {
  if (!reader) {
    const moduleUrl = embeddedUrl('plan-pdf-binary');
    const workerUrl = embeddedUrl('plan-worker-binary');
    const base = new URL(readerFolder,document.baseURI);
    reader = import(moduleUrl ?? new URL('plan-pdf.js',base).href).then(pdf => {
      pdf.GlobalWorkerOptions.workerSrc = workerUrl ?? new URL('plan-worker.js',base).href;
      return pdf;
    }).catch(() => {
      if (moduleUrl) URL.revokeObjectURL(moduleUrl);
      if (workerUrl) URL.revokeObjectURL(workerUrl);
      reader = undefined;
      throw Error('เปิดตัวอ่าน PDF ไม่ได้ กรุณาตรวจไฟล์เสริมในชุดเว็บ หรือลองคัดลอกข้อความมาวาง');
    });
  }
  return reader;
}

function pdfLines(items) {
  const lines = [];
  let line = '';
  let previous;
  const flush = () => { if (line.trim()) lines.push(line.trimEnd()); line = ''; previous = undefined; };
  for (const item of items) {
    if (typeof item.str !== 'string') continue;
    const [,, , ,x,y] = item.transform ?? [];
    const height = Math.abs(item.height || item.transform?.[3] || 0);
    const combining = /^\p{Mark}+$/u.test(item.str);
    if (!combining && previous && Number.isFinite(y) && Number.isFinite(previous.y) &&
      Math.abs(y - previous.y) > Math.max(2,previous.height * .45,height * .45)) flush();
    if (!combining && previous && item.str && !/\s$/.test(line) && !/^\s/.test(item.str) &&
      x - previous.end > Math.max(1,previous.height * .16)) line += ' ';
    line += item.str;
    if (!combining && item.str) previous = {y,height,end:x + (item.width ?? 0)};
    if (item.hasEOL) flush();
  }
  flush();
  return lines.join('\n');
}

async function readPdf(bytes, loader = loadPdfReader) {
  const pdf = await loader();
  let loading;
  try {
    loading = pdf.getDocument({data:bytes,isEvalSupported:false,useWorkerFetch:false,useWasm:false,disableFontFace:true});
    const doc = await loading.promise;
    if (doc.numPages > PLAN_PDF_PAGES) throw Error('PDF มีเกิน 40 หน้า กรุณาแบ่งเอกสารก่อนนำเข้า');
    const pages = [];
    const emptyPages = [];
    let length = 0;
    for (let index = 1; index <= doc.numPages; index++) {
      const page = await doc.getPage(index);
      const text = pdfLines((await page.getTextContent()).items);
      if (!text.trim()) emptyPages.push(index);
      length += text.length + (index > 1 ? 1 : 0);
      if (length > PLAN_LIMITS.characters) throw Error('ข้อความจาก PDF ยาวเกินขนาดที่รองรับ กรุณาแบ่งเอกสาร');
      pages.push(text);
      page.cleanup?.();
    }
    return {text:pages.join('\n'),emptyPages};
  } catch (error) {
    if (/[\u0e00-\u0e7f]/.test(error.message)) throw error;
    throw Error('อ่าน PDF ไม่ได้ ไฟล์อาจเสียหายหรือถูกล็อก ลองคัดลอกข้อความมาวาง');
  } finally { await loading?.destroy(); }
}

async function readPlanFile(file) {
  if (!file || file.size <= 0 || file.size > PLAN_FILE_LIMIT) throw Error('เลือกไฟล์ที่มีขนาดไม่เกิน 5 MB และมีข้อความ');
  if (file.name.length > PLAN_LIMITS.name) throw Error('ชื่อไฟล์ยาวเกินไป กรุณาเปลี่ยนชื่อก่อนนำเข้า');
  const ext = file.name.split('.').pop().toLowerCase();
  if (!['txt','md','markdown','docx','pdf'].includes(ext)) throw Error('เลือกไฟล์ TXT UTF-8, Markdown, DOCX หรือ PDF');
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.length > PLAN_FILE_LIMIT) throw Error('ไฟล์ใหญ่เกิน 5 MB กรุณาแบ่งเอกสาร');
  let result;
  if (ext === 'pdf') result = await readPdf(bytes);
  else if (ext === 'docx') result = {text:await readDocx(bytes)};
  else {
    try { result = {text:utf8(bytes)}; }
    catch { throw Error('อ่านตัวอักษรไม่ได้ กรุณาบันทึกไฟล์ข้อความเป็น UTF-8 หรือคัดลอกมาวาง'); }
  }
  if (!result.text.trim()) throw Error('ไม่พบข้อความที่อ่านได้ หากเป็นไฟล์สแกน กรุณาคัดลอกหรือพิมพ์ข้อความมาวาง');
  if (result.text.length > PLAN_LIMITS.characters || result.text.split(/\r\n?|\n/).length > PLAN_LIMITS.lines)
    throw Error('ข้อความยาวเกินที่รองรับ กรุณาแบ่งแผนแล้วเลือกไฟล์อีกครั้ง');
  return {...result,name:file.name};
}

return { PLAN_FILE_LIMIT, PLAN_PDF_PAGES, documentText, readDocx, pdfLines, readPdf, readPlanFile };
})();
const module39 = (() => {
const { masteryBySkill } = module20;
const { skillLabel } = module5;
const { CLOS, studentName } = module3;
const { badge, button, cloChip, empty, esc, heading, icon, pct, routeLink, subjectArt } = module17;
const { teachingEngine } = module34;
const { adjustmentFor, adjustmentLabel, findPlan, linkedQuestion, planQuestionRefs, planScope, storedPlans } = module16;
const { activeRevision, pendingRevision } = module4;








const locationFor = (plan,step) => 'plan/' + plan.id + '/' + step;
const sourceModes = {
  ready:'แผนที่ยืนยันเก็บในเบราว์เซอร์นี้',temporary:'การเปลี่ยนแปลงรอบนี้อยู่ชั่วคราวในแท็บนี้',recovery:'การเปลี่ยนแปลงรอบนี้อยู่ชั่วคราวในแท็บนี้'
};
const issueLabels = {
  conflict:'CLO ที่ระบุขัดกับหัวข้อที่โมเดลเสนอ',
  'multiple-clo':'พบหลาย CLO ที่เป็นไปได้ กรุณาเลือกผลลัพธ์ที่หัวข้อนี้วัด',
  ambiguous:'หลักฐานไม่ชัดพอให้เสนอ CLO',
  'out-of-scope':'ข้อความอาจอยู่นอกขอบเขตรายวิชา'
};

const planLink = (label = 'แผนการสอน',classes = 'btn secondary') => routeLink('faculty','plan',label,classes,'book');

function planCitation(source) {
  return source ? `<details class="plan-citation"><summary>ข้อความอ้างอิง · บรรทัด ${esc(source.startLine)}${source.endLine !== source.startLine ? '–' + esc(source.endLine) : ''}</summary>
    ${source.name ? `<p class="muted">${esc(source.name)}</p>` : ''}<blockquote>${esc(source.text)}</blockquote></details>` : '';
}

function questionPlanEvidence(link) {
  if (!link) return '';
  return `<section class="plan-evidence"><h3>ร่างจากแผนการสอน</h3><p>${esc(link.planTitle)} · ${esc(link.topicTitle)}</p>
    ${link.aligned === false ? '<small class="muted">ฉบับนี้ไม่นับในผลเฉพาะหัวข้อจากแผน</small>' : ''}
    ${planCitation(link.source)}
    ${link.planId ? button('เปิดแผนที่อ้างอิง','plan-source','btn quiet','',link.planId) : ''}</section>`;
}

function planRoute(state,path) {
  const [id,step] = (path || '').split('/');
  if (id === 'import' || id === 'topics' || id === 'library') return {step:id};
  const plans = storedPlans(state);
  const plan = id ? findPlan(state,id) : plans.at(-1);
  return plan ? {plan,step:step === 'advice' ? 'advice' : 'questions'} : {step:id ? 'missing' : 'import'};
}

const stepList = [
  ['import','นำเข้าแผน'],['topics','ตรวจหัวข้อและ CLO'],['questions','ร่างข้อสอบ'],['advice','ปรับการสอน']
];

function planSteps(page,workspace) {
  return `<nav class="plan-steps" aria-label="ขั้นตอนแผนการสอน"><ol>${stepList.map(([step,label],index) => {
    const path = page.plan && index > 1 ? locationFor(page.plan,step) : 'plan/' + step;
    const go = index === 0 || (index === 1 && workspace.analysis) || (index > 1 && page.plan);
    const caption = step === 'topics' ? `<span class="plan-step-full">${label}</span><span class="plan-step-short">ตรวจหัวข้อ</span>` : label;
    const content = `<span class="plan-step-n" aria-hidden="true">${index + 1}</span><span>${caption}</span>`;
    return `<li>${go ? `<a href="#faculty/${path}"${page.step === step ? ' aria-current="step"' : ''}>${content}</a>`
      : `<span class="plan-step-disabled">${content}</span>`}</li>`;
  }).join('')}</ol></nav>`;
}

function importPanel(workspace) {
  const format = 'TXT UTF-8, Markdown, DOCX หรือ PDF ที่มีข้อความ · ไม่เกิน 5 MB · PDF ไม่เกิน 40 หน้า';
  return `<div class="plan-import-grid"><aside class="plan-sample">${subjectArt('reasoning','plan-sample-art')}<h2>ลองแผนตัวอย่าง</h2>
      <p>สามหน่วยการเรียน ให้ AI ในเครื่องเสนอ CLO จากความหมายของข้อความ</p>
      ${button('ลองแผนตัวอย่าง','plan-example','btn primary','',teachingEngine.examples[1].id)}
      <details><summary>ตัวอย่างเพิ่มเติมและดาวน์โหลด</summary>
      ${button('ใช้ตัวอย่างที่ระบุ CLO','plan-example','btn secondary','',teachingEngine.examples[0].id)}
      ${button('ดาวน์โหลดตัวอย่าง TXT','plan-sample-download','btn quiet','download',teachingEngine.examples[1].id)}</details>
    </aside>
    <section class="card plan-input">
    <form data-form="plan-analyze"><h2>นำเข้าแผน</h2>
    <p class="simulation-caption">ไฟล์ต้นฉบับอยู่ในเครื่อง การส่งออกเกิดเมื่ออาจารย์กดปุ่มดาวน์โหลดหรือส่งออก</p>
    <p class="muted">หนึ่งบทต่อหนึ่งบรรทัด ระบุหัวข้อและกติกาที่ใช้ตอบ เช่น หน่วยการแปลผล ตัวชี้วัด J ต้องลดลงอย่างน้อย 4 คะแนน</p>
    <label class="field plan-file">เลือกไฟล์จากเครื่อง<span class="muted">${format}</span>
      <input id="plan-file-input" type="file" accept=".txt,.md,.markdown,.docx,.pdf" aria-describedby="plan-file-status"></label>
    <p id="plan-file-status" role="status" aria-live="polite">${esc(workspace.fileMessage)}</p>
    <label class="field">ชื่อแผน<input name="plan-name" data-plan-input="name" value="${esc(workspace.name)}" maxlength="160"></label>
    <label class="field">ข้อความแผน<textarea name="plan-text" data-plan-input="text" rows="9" required>${esc(workspace.text)}</textarea></label>
    <div class="form-error" data-error role="alert" tabindex="-1"></div>
    <button class="btn primary" type="submit">${icon('sparkle',18)} แยกหัวข้อและเสนอ CLO</button></form></section></div>
    <details class="plan-method"><summary>AI ในเครื่องทำงานอย่างไร</summary><p>AI จับคู่หัวข้อกับ CLO และเลือกแม่แบบข้อสอบและกิจกรรมจากข้อความในแผน โดยใช้ ${esc(teachingEngine.model)} ที่ฝึกมาแล้ว ใช้เวกเตอร์ความหมายและกติกาของ 3 CLO ในวิชา PHARM 201 การร่างอาศัยเงื่อนไขในแผนโดยใช้แม่แบบและโมเดลที่ฝึกไว้แล้ว ไม่มี LLM หรือการฝึกโมเดลเพิ่ม อาจารย์เป็นผู้ตรวจและเลือกใช้</p></details>`;
}

function topicReview(workspace) {
  if (!workspace.analysis) return empty('ยังไม่มีผลวิเคราะห์','นำเข้าข้อความเพื่อเริ่มตรวจหัวข้อ',routeLink('faculty','plan/import','ไปขั้นนำเข้า'));
  const all = workspace.drafts;
  return `<section class="plan-review"><h2>ตรวจหัวข้อและ CLO</h2>
    <p class="muted">เลือกเฉพาะหัวข้อที่ต้องการเก็บ ตรวจ CLO และปรับใจความก่อนยืนยัน</p>
    <form data-form="plan-confirm"><div class="plan-topic-grid">
    ${all.map(({topic,clo,include}) => {
      const carry = ' data-plan-topic="' + esc(topic.id) + '"';
      const profile = teachingEngine.profiles.find(item => item.key === topic.inferred?.profileKey);
      const label = topic.issue ? issueLabels[topic.issue] : topic.suggestion?.basis === 'stated' ? 'ระบุไว้ในแผน' : 'โมเดลเสนอ';
      return `<article class="card plan-topic"><div class="plan-topic-head">
        <h3>${esc(topic.title || 'หัวข้อบรรทัด ' + topic.source.startLine)}</h3>${badge(label || 'รออาจารย์ทวน',topic.issue ? 'amber' : 'teal')}</div>
        ${topic.issue === 'conflict' ? `<p class="muted">ในแผน ${esc(topic.statedClos.join(', '))} · โมเดลเสนอ ${esc(topic.inferred?.clo)}</p>` :
        topic.suggestion?.basis === 'model' && profile ? `<p class="muted">โมเดลเชื่อมกับ ${esc(profile.name)} · ${esc(profile.clo)} ${esc(topic.inferred.reason)}</p>` : ''}
        ${planCitation(topic.source)}
        <label class="plan-check"><input type="checkbox" name="include-${topic.id}" data-plan-field="include"${carry}${include ? ' checked' : ''}> เก็บหัวข้อนี้</label>
        <label class="field">ชื่อหัวข้อ<input name="title-${topic.id}" data-plan-field="title"${carry} value="${esc(topic.title)}" maxlength="100"></label>
        <label class="field">ผลลัพธ์การเรียนรู้<select name="clo-${topic.id}" data-plan-field="clo"${carry}><option value="">เลือก CLO</option>
          ${CLOS.map(item => `<option value="${item.id}"${clo === item.id ? ' selected' : ''}>${esc(item.id + ' · ' + item.name)}</option>`).join('')}</select></label>
        <label class="field">ใจความและกติกา<textarea name="conditions-${topic.id}" data-plan-field="conditions"${carry} rows="3">${esc(topic.conditions.join('\n'))}</textarea></label>
        <label class="field">กิจกรรมจากแผน<textarea name="activities-${topic.id}" data-plan-field="activities"${carry} rows="2">${esc(topic.activities.join('\n'))}</textarea></label></article>`;
    }).join('')}</div>
    ${workspace.analysis.omitted.length ? `<details class="plan-method"><summary>ส่วนที่เว้นไว้ ${workspace.analysis.omitted.length} บรรทัด</summary>
      <ul>${workspace.analysis.omitted.map(line => `<li>บรรทัด ${line.number} · ${esc(line.text)}</li>`).join('')}</ul></details>` : ''}
    <div class="form-error" role="alert" data-error tabindex="-1"></div>
    <div class="actions">${routeLink('faculty','plan/import','กลับไปแก้ข้อความ')}<button class="btn primary" type="submit">ยืนยันและบันทึกแผน</button></div></form></section>`;
}

function questionsPanel(state,plan) {
  return `<section><div class="card-head"><div><h2>ร่างข้อสอบจากหัวข้อ</h2><p>ตรวจร่างในหน้าต่างแก้ไข แล้วส่งเข้าคิวอาจารย์เพื่ออนุมัติ</p></div>
    ${routeLink('faculty',locationFor(plan,'advice'),'ไปขั้นปรับการสอน','btn secondary','arrow')}</div>
    <div class="plan-topic-grid">${plan.topics.map(topic => {
      const question = linkedQuestion(state,plan.id,topic.id);
      const revision = question && (pendingRevision(question) ?? activeRevision(question));
      const generated = !revision && teachingEngine.draft(topic,topic);
      const status = revision && ({draft:'ฉบับร่าง',pending:'ส่งตรวจแล้ว',returned:'ส่งกลับแก้ไข',approved:'อนุมัติแล้ว'})[revision.status];
      return `<article class="card plan-topic"><div class="question-meta">${cloChip(topic.clo)}${status ? badge(question.id + ' · ' + status,'teal') : badge('ยังไม่มีข้อสอบ')}</div>
        <h3>${esc(topic.title)}</h3>${planCitation(topic.source)}
        ${revision?.planLink?.aligned === false ? '<p class="muted">ฉบับนี้แยกออกจากผลเฉพาะหัวข้อ</p>' : ''}
        ${generated?.status === 'needs-input' ? `<details class="start-guide"><summary>ทำอย่างไรเมื่อยังร่างไม่ได้</summary>
          <p>${esc(generated.message)} ตัวอย่างกติกาสมมติ “หากสัญญาณ X สูงกว่า 5 หน่วย ให้เลือกวิธี A”</p>
          <p>เปิดร่างด้วยตนเอง แล้วใส่คำถาม ตัวเลือก คำตอบ และเหตุผลจากกติกาที่ระบุชัดเจนในโจทย์ ร่างจะเชื่อมกับแผนและเข้าคิวตรวจของอาจารย์</p>
          ${routeLink('faculty','plan/import','กลับไปวิเคราะห์ข้อความแผน','btn quiet')}</details>` : ''}
        <div class="actions">${revision ? button(revision.status === 'pending' ? 'ตรวจร่างข้อสอบ' : 'เปิดข้อสอบ ' + question.id,
          revision.status === 'pending' ? 'review' : 'edit','btn secondary','',question.id)
          : button(generated?.status === 'draft' ? 'ร่างข้อสอบ' : 'เปิดร่างด้วยตนเอง','plan-draft','btn primary','',topic.id)}</div></article>`;
    }).join('')}</div></section>`;
}

const adviceDraftKey = (planId,topicId,scopeId) => planId + ':' + topicId + ':' + scopeId;

function planAdviceSelection(state,plan,workspace) {
  const topic = plan.topics.find(item => item.id === workspace.topicId) ?? plan.topics[0];
  const scope = planScope(state,workspace.scope) ?? {kind:'cohort'};
  const scopeId = scope.studentId ?? 'cohort';
  return {topic,scope,scopeId};
}

function planAdvice(state,plan,workspace) {
  const {topic,scope,scopeId} = planAdviceSelection(state,plan,workspace);
  const refs = planQuestionRefs(state,plan.id,topic.id);
  const result = teachingEngine.advise(state,topic,{match:topic,scope,questionRefs:refs});
  return {topic,scopeId,result,choice:adjustmentFor(plan,topic.id,scopeId)};
}

function suggestedActivity(result) {
  return result.status !== 'ready' ? '' : [result.activity.name,...result.activity.steps,
    'คำถามเช็กความเข้าใจ — ' + result.activity.check.prompt].join('\n');
}

function metricsBox(label,metrics,none,extra = '') {
  if (!metrics?.eligible) return `<article class="plan-metric"><h3>${label}</h3><p>${none}</p>${extra}</article>`;
  const unit = metrics.unit === 'question' ? 'ข้อ' : 'คู่ผู้เรียน–ข้อสอบ';
  return `<article class="plan-metric"><h3>${label}</h3><strong>${pct(metrics.masteryPct)}</strong>
    ${metrics.assessed ? `<p>ถูกล่าสุด ${metrics.correct}/${metrics.assessed} ${unit}</p>` : ''}<p>ประเมินแล้ว ${metrics.assessed}/${metrics.eligible} ${unit} · ${pct(metrics.coveragePct)}</p>${extra}</article>`;
}

function skillAdvice(state,topic,scopeId) {
  const ids = scopeId === 'cohort' ? state.students.map(student => student.id) : [scopeId];
  const skills = masteryBySkill(state,ids,{clo:topic.clo}).filter(skill => skill.available && skill.id !== 'unclassified');
  const sparse = skills.find(skill => !skill.assessed);
  const rethink = skills.filter(skill => skill.assessed > skill.correct).sort((a,b) => a.mastery - b.mastery)[0];
  const focus = sparse ?? rethink;
  if (!focus) return '';
  const unit = scopeId === 'cohort' ? 'คู่ผู้เรียน–ข้อสอบ' : 'ข้อ';
  return '<p class="muted"><strong>' + esc(skillLabel(focus.id)) + '</strong> · ' +
    (sparse ? 'ยังไม่ประเมิน (0/' + focus.available + ' ' + unit + ') ลองใช้คำถามสั้นเพื่อเก็บข้อมูลตั้งต้น'
      : 'ถูกล่าสุด ' + focus.correct + '/' + focus.assessed + ' ' + unit + ' ลองหยิบข้อที่ยังตอบไม่ถูกมาคุยเหตุผลร่วมกัน') + '</p>';
}

function advicePanel(state,plan,workspace) {
  const {topic,scopeId,result,choice} = planAdvice(state,plan,workspace);
  const option = (value,label,selected) => `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(label)}</option>`;
  const scopeOptions = option('cohort','ทั้งกลุ่ม',scopeId) + state.students.map(student =>
    option(student.id,studentName(student) + ' · ' + student.id,scopeId)).join('');
  const scopeLabel = scopeId === 'cohort' ? 'ทั้งกลุ่ม'
    : studentName(state.students.find(student => student.id === scopeId)) + ' · ' + scopeId;
  const activityText = workspace.adjustmentDrafts.get(adviceDraftKey(plan.id,topic.id,scopeId))
    ?? choice?.activity ?? suggestedActivity(result);
  const skillContext = skillAdvice(state,topic,scopeId);
  const skillDetails = skillContext ? '<details><summary>ดูหลักฐานแยกตามระดับโจทย์</summary>' + skillContext + '</details>' : '';
  const exportable = plan.adjustments.some(item => item.scope === scopeId);
  return `<section class="plan-advice"><h2>ปรับการสอน</h2>
    <form id="plan-advice-picker" class="plan-pickers" data-form="plan-advice-view" data-shown-topic="${esc(topic.id)}" data-shown-scope="${esc(scopeId)}">
      <label class="field">หัวข้อ<select name="topic">${plan.topics.map(item => option(item.id,item.title,topic.id)).join('')}</select></label>
      <label class="field">ขอบเขต<select name="scope">${scopeOptions}</select></label>
      <button class="btn secondary" type="submit">ดูคำแนะนำล่าสุด</button>
    </form>
    <p id="plan-advice-pending" class="plan-advice-pending" role="status" aria-atomic="true"></p>
    <p class="plan-viewing"><strong>กำลังดูผลของ ${esc(scopeLabel)}</strong> · ${esc(topic.title)}</p>
    ${result.status !== 'ready' ? `<p role="status">${esc(result.message)}</p>` : `<div class="plan-metrics">
       ${metricsBox('ภาพรวม CLO · ' + esc(topic.clo),result.cloEvidence,'ยังไม่มีข้อที่เข้าเกณฑ์ใน CLO นี้',skillDetails)}
       ${metricsBox('หัวข้อนี้',result.topicEvidence,'ยังไม่มีข้อสอบฉบับที่อนุมัติและเชื่อมกับหัวข้อนี้')}
    </div>
    <div class="plan-advice-grid"><article class="card"><h3>กิจกรรมเดิม</h3>
      ${topic.activities.length ? `<ul>${topic.activities.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : '<p class="muted">แผนต้นทางยังไม่ได้ระบุกิจกรรม</p>'}
      ${planCitation(topic.source)}</article>
      <article class="card plan-suggestion"><div class="question-meta">${cloChip(topic.clo)}${badge('AI ในเครื่อง','violet')}</div>
      <h3>${esc(result.activity.name)}</h3><p>${esc(result.topicGuidance.reason)}</p>
      <ol>${result.activity.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      <h4>คำถามเช็กความเข้าใจ</h4>
      ${result.activity.check.context ? `<p class="muted">${esc(result.activity.check.context)}</p>` : ''}
      <p>${esc(result.activity.check.prompt)}</p>
      <p class="simulation-caption">ใช้ฟังเหตุผลเพื่อเช็กความเข้าใจโดยไม่นับคะแนน ก่อนนำไปวัดผลควรตรวจความซ้ำกับข้อสอบในคลัง</p>
      </article></div>
    <section class="card plan-decision"><h3>การตัดสินใจของอาจารย์</h3>
      <p><strong>บันทึกสำหรับ ${esc(scopeLabel)}</strong> · ${esc(topic.title)}</p>
      ${choice ? `<p class="muted">บันทึกไว้ · ${esc(adjustmentLabel(choice.action))} สำหรับขอบเขตนี้</p><blockquote>${esc(choice.activity)}</blockquote>` : ''}
      <form data-form="plan-adjust" data-id="${esc(plan.id)}"><input type="hidden" name="topic" value="${esc(topic.id)}"><input type="hidden" name="scope" value="${esc(scopeId)}">
      <fieldset id="plan-advice-controls" class="plan-advice-controls">
      <legend class="sr-only">กิจกรรมและการส่งออกสำหรับ ${esc(scopeLabel)}</legend>
      <label class="field">ข้อความกิจกรรมที่จะใช้<textarea rows="5" name="activity" maxlength="3500" data-plan-activity>${esc(activityText)}</textarea></label>
      <div data-error class="form-error" role="alert" tabindex="-1"></div><div class="actions">
      <button type="submit" class="btn primary" value="accept">รับข้อเสนอ</button>
      <button type="submit" class="btn secondary" value="edit">แก้ก่อนใช้และบันทึก</button>
      <button type="submit" class="btn quiet" value="keep">คงกิจกรรมเดิม</button>
      ${exportable ? button('ส่งออกแผน TXT','plan-export','btn secondary','download',plan.id) : ''}</div>
      ${exportable ? '<p class="simulation-caption">ส่งออกทุกหัวข้อของแผนในขอบเขตที่แสดง</p>' : ''}</fieldset></form></section>`}</section>`;
}

function facultyPlan(state,page,workspace,mode) {
  const {plan,step} = page;
  const choices = storedPlans(state);
  const actions = (step !== 'import' ? routeLink('faculty','plan/import','นำเข้าแผนใหม่','btn secondary','plus') : '') +
    (choices.length && step !== 'library' ? routeLink('faculty','plan/library','แผนที่บันทึกไว้','btn quiet','book') : '');
  const title = plan?.title ?? 'แผนการสอนและ AI';
  const description = plan ? sourceModes[mode] : 'ใช้ข้อมูลสมมติเท่านั้น อ่านไฟล์ในเครื่องและเก็บเฉพาะหัวข้อที่อาจารย์ยืนยัน';
  const views = {
    import:() => importPanel(workspace),topics:() => topicReview(workspace),
    questions:() => questionsPanel(state,plan),advice:() => advicePanel(state,plan,workspace),
    missing:() => empty('ไม่พบแผนนี้','เปิดรายการแผนที่บันทึกไว้ หรือนำเข้าแผนใหม่',routeLink('faculty','plan/library','ดูรายการแผน')),
    library:() => choices.length ? `<section class="card"><h2>แผนที่บันทึกไว้</h2><ul class="plan-library">
      ${[...choices].reverse().map(item => `<li><div><strong>${esc(item.title)}</strong><p>${item.topics.length} หัวข้อ · ${esc(sourceModes[mode])}</p></div>
      ${routeLink('faculty',locationFor(item,'questions'),'เปิดแผน','btn secondary','chevron')}</li>`).join('')}</ul></section>`
      : empty('ยังไม่มีแผนที่ยืนยัน','เริ่มจากตัวอย่างหรือเลือกไฟล์จากเครื่อง',routeLink('faculty','plan/import','นำเข้าแผน'))
  };
  return heading(title,description,actions) + planSteps(page,workspace) + views[step]();
}

return { planLink, planCitation, questionPlanEvidence, planRoute, adviceDraftKey, planAdviceSelection, planAdvice, suggestedActivity, facultyPlan };
})();
const module33 = (() => {
const { teachingEngine } = module34;
const { choosePlanMatch } = module36;
const { readPlanFile } = module38;
const { confirmTeachingPlan, findPlan, linkedQuestion, planScope, revisedPlanText, savePlanAdjustment } = module16;
const { adviceDraftKey, planAdvice, planAdviceSelection, planRoute, suggestedActivity } = module39;






const lines = value => value.split(/\r\n?|\n/).map(line => line.trim()).filter(Boolean);
const allowedActions = new Set(['plan-example','plan-sample-download','plan-draft','plan-export']);
const allowedForms = new Set(['plan-analyze','plan-confirm','plan-advice-view','plan-adjust']);

function createPlanWorkspace(api,readFile = readPlanFile) {
  const view = {name:'',text:'',sourceName:'',fileMessage:'',analysis:null,drafts:[],scope:'cohort',topicId:'',adjustmentDrafts:new Map()};
  let request = 0;
  let reading = false;

  function cancelRead() {
    request++;
    if (reading) {
      reading = false;
      setFileMessage('');
    }
  }

  function setFileMessage(text) {
    view.fileMessage = text;
    const panel = document.querySelector('#plan-file-status');
    if (panel) panel.textContent = text;
  }

  async function fileSelected(file) {
    cancelRead();
    if (!file) return;
    const version = request;
    reading = true;
    setFileMessage('กำลังอ่านข้อความจากไฟล์…');
    try {
      const result = await readFile(file);
      if (version !== request) return;
      view.name = result.name;
      view.sourceName = result.name;
      view.text = result.text;
      view.analysis = null;
      const skip = result.emptyPages?.length ? ' หน้าที่ไม่มีข้อความ ' + result.emptyPages.join(', ') + ' กรุณาตรวจและเติมข้อความเองหากจำเป็น' : '';
      setFileMessage('อ่านไฟล์แล้ว ตรวจแก้ข้อความด้านล่างก่อนแยกหัวข้อ' + skip);
      const name = document.querySelector('[data-plan-input="name"]');
      const text = document.querySelector('[data-plan-input="text"]');
      if (name) name.value = view.name;
      if (text) text.value = view.text;
    } catch (error) {
      if (version === request) {
        setFileMessage(/[\u0e00-\u0e7f]/.test(error.message) ? error.message
          : 'อ่านไฟล์ไม่สำเร็จ ลองเลือกไฟล์อีกครั้งหรือคัดลอกข้อความมาวาง');
      }
    } finally {
      if (version === request) reading = false;
    }
  }

  function pickerNeedsApply(picker) {
    if (!picker?.elements) return false;
    return picker.elements.namedItem('topic').value !== picker.dataset.shownTopic ||
      picker.elements.namedItem('scope').value !== picker.dataset.shownScope;
  }

  const applyMessage = 'กดดูคำแนะนำล่าสุดเพื่อใช้หัวข้อและขอบเขตที่เพิ่งเลือก';

  function syncAdvicePicker(picker) {
    const pending = pickerNeedsApply(picker);
    const status = document.querySelector('#plan-advice-pending');
    const controls = document.querySelector('#plan-advice-controls');
    if (controls) controls.disabled = pending;
    const message = pending ? applyMessage : '';
    if (status && status.textContent !== message) status.textContent = message;
  }

  function requireDisplayedAdvice(state,plan,topicId,scopeId) {
    const route = planRoute(state,api.path());
    const shown = planAdviceSelection(state,plan,view);
    if (route.step !== 'advice' || route.plan?.id !== plan.id ||
      pickerNeedsApply(document.querySelector('#plan-advice-picker')) ||
      (topicId !== undefined && (shown.topic.id !== topicId || shown.scopeId !== scopeId))) {
      throw Error(applyMessage);
    }
    return shown;
  }

  function input(target) {
    if (target.form?.id === 'plan-advice-picker' && ['topic','scope'].includes(target.name)) {
      syncAdvicePicker(target.form);
      return;
    }
    const field = target.dataset?.planInput;
    if (field === 'name' || field === 'text') {
      cancelRead();
      view[field] = target.value;
      view.analysis = null;
      return;
    }
    const edit = view.drafts.find(item => item.topic.id === target.dataset?.planTopic);
    const key = target.dataset?.planField;
    if (edit && key === 'include') edit.include = target.checked;
    if (edit && key === 'clo') edit.clo = target.value;
    if (edit && key === 'title') edit.topic.title = target.value;
    if (edit && ['conditions','activities'].includes(key)) edit.topic[key] = target.value.split(/\r\n?|\n/);
    if (target.dataset?.planActivity !== undefined) {
      const {plan,step} = planRoute(api.state(),api.path());
      if (plan && step === 'advice') {
        const {topic,scopeId} = planAdviceSelection(api.state(),plan,view);
        view.adjustmentDrafts.set(adviceDraftKey(plan.id,topic.id,scopeId),target.value);
      }
    }
  }

  function action(name,target) {
    const id = target.dataset.id;
    if (!allowedActions.has(name)) return false;
    if (name === 'plan-example' || name === 'plan-sample-download') {
      const sample = teachingEngine.examples.find(item => item.id === id);
      if (!sample) return true;
      if (name === 'plan-sample-download') {
        api.download(sample.text + '\n','text/plain;charset=utf-8','PHARM-201-' + sample.id + '.txt');
      } else {
        cancelRead();
        Object.assign(view,{text:sample.text,name:sample.name,sourceName:sample.name,analysis:null,fileMessage:'ใส่ข้อความตัวอย่างแล้ว แก้ข้อความได้ก่อนแยกหัวข้อ'});
        api.go('import','[data-plan-input="text"]');
      }
      return true;
    }
    if (name === 'plan-export') {
      const state = api.state();
      const plan = findPlan(state,id);
      if (!plan) return true;
      const {scopeId} = requireDisplayedAdvice(state,plan);
      if (plan.adjustments.some(item => item.scope === scopeId)) {
        const kind = scopeId === 'cohort' ? 'cohort' : 'individual';
        api.download(revisedPlanText(plan,scopeId),'text/plain;charset=utf-8','PHARM-201-' + plan.id + '-' + kind + '-revised.txt');
      }
      return true;
    }
    const current = api.state();
    const {plan} = planRoute(current,api.path());
    const topic = plan?.topics.find(item => item.id === id);
    if (!topic) throw Error('เลือกหัวข้อจากแผนที่ยืนยันแล้ว');
    if (linkedQuestion(current,plan.id,topic.id)) throw Error('หัวข้อนี้มีข้อสอบอยู่แล้ว กรุณาเปิดจากแผน');
    const result = teachingEngine.draft(topic,topic);
    const question = result.question ?? {title:topic.title,clo:topic.clo,choices:Array(5).fill(''),source:teachingEngine.draftSource};
    const planLink = {planId:plan.id,topicId:topic.id,planTitle:plan.title,topicTitle:topic.title,source:topic.source};
    api.editor({...question,planLink,planMessage:result.message},target);
    return true;
  }

  function confirmEntries(value,data) {
    if (!view.analysis || !view.drafts.length) throw Error('กรุณาแยกหัวข้อจากข้อความก่อน');
    return view.drafts.map(({topic}) => {
      const id = topic.id;
      const include = data.has('include-' + id);
      if (!include) return {include:false,topic};
      const edited = {...topic,title:value('title-' + id).trim(),
        conditions:lines(value('conditions-' + id)),activities:lines(value('activities-' + id)),issue:null};
      if ([...edited.conditions,...edited.activities].join('\n').length > 3500)
        throw Error('ใจความและกิจกรรมต่อหัวข้อเกิน 3,500 ตัวอักษร กรุณาแบ่งหัวข้อ');
      return {include,topic:edited,confirmed:choosePlanMatch(edited,{clo:value('clo-' + id)})};
    });
  }

  async function submit(operation,value,data,submitter) {
    if (!allowedForms.has(operation)) return false;
    if (operation === 'plan-analyze') {
      cancelRead();
      view.name = value('plan-name').trim();
      view.text = value('plan-text');
      const analysis = teachingEngine.analyze(view.text,{sourceName:view.sourceName});
      if (analysis.errors.length) throw Error(analysis.errors[0].message);
      view.analysis = analysis;
      view.drafts = analysis.topics.map(topic => ({topic,include:topic.issue !== 'out-of-scope',clo:topic.issue ? '' : topic.suggestion?.clo ?? ''}));
      if (!view.name) view.name = 'แผน PHARM 201';
      api.go('topics');
      return true;
    }
    if (operation === 'plan-confirm') {
      const start = api.path();
      const entries = confirmEntries(value,data);
      const name = view.name;
      const result = await api.mutate(state => confirmTeachingPlan(state,name,entries));
      if (api.path() === start) {
        view.analysis = null;
        view.drafts = [];
        view.name = '';
        view.sourceName = '';
        view.text = '';
        api.go(result.result.id + '/questions');
        api.notify(result.saved ? 'บันทึกแผนในเบราว์เซอร์แล้ว' : 'เก็บแผนสำหรับการใช้งานชั่วคราวแล้ว');
      }
      return true;
    }
    const {plan} = planRoute(api.state(),api.path());
    const topicId = value('topic');
    const scope = value('scope');
    if (!plan?.topics.some(item => item.id === topicId) || !planScope(api.state(),scope)) throw Error('กรุณาเลือกหัวข้อและขอบเขตอีกครั้ง');
    if (operation === 'plan-advice-view') {
      view.topicId = topicId;
      view.scope = scope;
      api.refresh();
      api.go(plan.id + '/advice');
      return true;
    }
    requireDisplayedAdvice(api.state(),plan,topicId,scope);
    const draftKey = adviceDraftKey(plan.id,topicId,scope);
    const decision = submitter?.value;
    const activity = value('activity');
    const start = api.path();
    if (decision === 'edit') view.adjustmentDrafts.set(draftKey,activity);
    const draftAtSubmit = view.adjustmentDrafts.get(draftKey);
    const committed = await api.mutate(state => {
      const live = findPlan(state,plan.id);
      if (!live) throw Error('ไม่พบแผนที่บันทึกไว้');
      requireDisplayedAdvice(state,live,topicId,scope);
      const advice = planAdvice(state,live,{topicId,scope});
      const text = decision === 'accept' ? suggestedActivity(advice.result)
        : decision === 'keep' ? advice.topic.activities.join('\n') : activity;
      return savePlanAdjustment(state,live.id,topicId,scope,decision,text);
    });
    if (api.path() === start) {
      if (view.adjustmentDrafts.get(draftKey) === draftAtSubmit) view.adjustmentDrafts.delete(draftKey);
      api.go(plan.id + '/advice');
      api.notify(committed.saved ? 'บันทึกการตัดสินใจของอาจารย์แล้ว' : 'เก็บการตัดสินใจไว้ชั่วคราวในแท็บนี้');
    }
    return true;
  }

  function reset() {
    cancelRead();
    Object.assign(view,{name:'',text:'',sourceName:'',fileMessage:'',analysis:null,drafts:[],scope:'cohort',topicId:'',adjustmentDrafts:new Map()});
  }

  return {view,action,handlesForm:operation => allowedForms.has(operation),submit,input,fileSelected,cancelRead,reset};
}

return { createPlanWorkspace };
})();
const module40 = (() => {
const { gettingStarted } = module23;
const { printButton } = module21;
const { matchesQuestionScope, skillLabel } = module5;
const { skillOptions, skillPanel, skillTag } = module19;
const { CLOS, SIM_AI, SIMULATION_NOTICE, studentName } = module3;
const { activeRevision, mastery, pendingQuestions, pendingRevision, rankedGaps } = module4;
const { analysisNav, badge, button, cardHead, cloChip, empty, esc, formatDate, heading, icon, letter, pct, routeLink, subjectArt } = module17;
const { planLink, questionPlanEvidence } = module39;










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
    <ol class="gap-list">${rankedGaps(stats.byClo).map(clo => `<li><button type="button" class="gap-link" data-action="clo-bank" data-id="${esc(clo.id)}">
    <span class="gap-heading"><strong>${esc(clo.name)}</strong> <span class="gap-value">${pct(clo.gap)} ${icon('chevron',15)}</span></span>
    <span class="gap-track" aria-hidden="true"><span style="width:${clo.gap ?? 0}%"></span></span>
    <small>${esc(clo.id)} · ประเมินแล้ว ${clo.assessed} / ${clo.available} คู่</small>
    <span class="sr-only">เปิดคลังข้อสอบที่อนุมัติแล้วของหัวข้อนี้</span></button></li>`).join('')}</ol></section>`;
}

function reviewCard(question,compact = false) {
  const draft = pendingRevision(question);
  return `<article class="${compact ? 'review-preview' : 'card review-item'}">
    <div class="question-meta">${cloChip(draft.clo)}${statusBadge(draft.status)}${draft.planLink ? badge('ร่างจากแผนการสอน','blue') : draft.source === SIM_AI ? badge(aiLabel,'violet') : ''}
    <span>${esc(question.id)}${question.activeRevisionId ? ' · ฉบับแก้ไข' : ''}</span></div><h3>${esc(draft.title)}</h3>
    ${compact ? '' : `<p>${esc(draft.stem)}</p>`}<div class="actions">${button('ตรวจร่างข้อสอบ','review','btn secondary','arrow',question.id)}</div></article>`;
}

function facultyOverview(state) {
  const stats = cohort(state);
  const queue = pendingQuestions(state);
  const active = state.questions.filter(activeRevision).length;
  const tools = csvAction() + button('คืนค่าข้อมูลจำลอง','reset','btn secondary','reset');
  const shortcuts = '<div class="overview-shortcuts">' + planLink('แผนการสอนและ AI','btn primary') +
    routeLink('faculty','learners','ดูรายบุคคล','btn secondary') +
    routeLink('faculty','rooms','ห้องทดลอง','btn secondary','book') +
    routeLink('faculty','data','ศูนย์ข้อมูล','btn secondary') + '</div>';
  return heading('ภาพรวม','ดูผลของกลุ่มผู้เรียนจำลองและตรวจโจทย์ก่อนนำไปใช้ฝึก',
    shortcuts + '<div class="overview-tools-desktop">' + tools + '</div>') + gettingStarted('faculty') +
    `<div class="kpi-grid">${kpi('คะแนนความเข้าใจของกลุ่ม',pct(stats.percent),'ตอบถูก ' + stats.correct + ' จาก ' + stats.assessed + ' คู่','mastery')}
    ${kpi('ผู้เรียนจำลอง',state.students.length,'หน้าของนักศึกษาใช้รหัส S01','users','blue')}
    ${kpi('ข้อสอบที่อนุมัติแล้ว',active,'เฉพาะฉบับที่ใช้ฝึกปัจจุบัน','book','violet')}
    ${kpi('รอตรวจ',queue.length,queue.length ? 'ฉบับที่ส่งมาตรวจ' : 'ตรวจครบแล้ว','queue','amber',
      queue.length ? button('ตรวจร่างถัดไป','review','btn secondary','',queue[0].id) : '')}</div>
    <p class="pair-definition">หนึ่งคู่คือผู้เรียนหนึ่งคนกับข้อสอบหนึ่งข้อ</p>
    <div class="faculty-grid">${gapCard(stats)}${cohortChart(stats)}</div>
    <section class="review-panel">${cardHead('ร่างที่รอตรวจ','',routeLink('faculty','queue','ดูรายการรอตรวจ','btn quiet','chevron'))}
    ${queue.length ? reviewCard(queue[0],true) : empty('ตรวจร่างครบแล้ว','เมื่อมีข้อสอบส่งมาตรวจ จะแสดงในรายการนี้')}</section>
    <div class="overview-tools-mobile">${tools}</div>${printButton()}`;
}

function facultyAnalytics(state,skillFilters) {
  const stats = cohort(state);
  return heading('วิเคราะห์ราย CLO','ดูผลรายหัวข้อและแยกคะแนนออกจากจำนวนครั้งที่ฝึก',csvAction() + printButton()) + analysisNav('analytics') +
    `<div class="kpi-grid analytics-kpis">${kpi('คะแนนความเข้าใจของกลุ่ม',pct(stats.percent),'ตอบถูก ' + stats.correct + ' จาก ' + stats.assessed + ' คู่','mastery')}
    ${kpi('ความครอบคลุมการประเมิน',stats.assessed,'จาก ' + stats.available + ' คู่ผู้เรียน–ข้อสอบที่ประเมินได้','users','blue')}
    ${kpi('จำนวนครั้งที่ส่งคำตอบ',stats.attempts,'รวมการตอบซ้ำและข้อสอบฉบับก่อนหน้า','practice','violet')}</div>
    <p class="pair-definition">หนึ่งคู่คือผู้เรียนหนึ่งคนกับข้อสอบหนึ่งข้อ</p>
    <div class="analytics-grid">${gapCard(stats)}${cohortChart(stats)}</div>
    ${skillPanel(state,state.students.map(student => student.id),'cohort',skillFilters)}
    <section class="card learners">${cardHead('ผลรายผู้เรียน','ใต้คะแนนเป็นจำนวนที่ตอบถูกเทียบกับจำนวนข้อที่ประเมินแล้ว')}
    <div class="data-header" aria-hidden="true"><span>ผู้เรียน</span><span>คะแนนรวม</span><span>CLO 1</span><span>CLO 2</span><span>CLO 3</span><span>ครั้งที่ส่ง</span></div>
    <div class="data-list" role="list">${state.students.map(student => {
      const result = mastery(state,[student.id]);
      return `<div class="data-row" role="listitem"><a class="learner-name learner-table-link" href="#faculty/learners/${encodeURIComponent(student.id)}"><span class="avatar" aria-hidden="true">${icon('user',20)}</span>
      <span><strong>${esc(studentName(student))}</strong><small>${esc(student.id)}</small></span>${icon('chevron',15)}</a>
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
    if (!matchesQuestionScope(revision,filters) || (filters.status && revision.status !== filters.status)) return [];
    const searchText = [question.id,revision.title,revision.clo,revision.stem,revision.source,sourceLabel(revision.source)].join(' ').toLowerCase();
    return !query || searchText.includes(query) ? [{question,revision}] : [];
  }).reverse();
  return `<p class="results-count" role="status">${results.length} ข้อ</p>${results.length ? `<div class="bank-list">${results.map(({question,revision}) =>
    `<article class="bank-row"><div><div class="question-meta"><span class="question-id">${esc(question.id)}</span>
    ${cloChip(revision.clo)}${skillTag(revision)}${statusBadge(revision.status)}${question.activeRevisionId && pendingRevision(question) ? badge('มีฉบับที่ใช้ฝึกอยู่') : ''}
    ${revision.planLink ? badge('ร่างจากแผนการสอน','blue') : revision.source === SIM_AI ? badge(aiLabel,'violet') : ''}</div><h3>${esc(revision.title)}</h3><p>${esc(revision.stem)}</p></div>
    <div class="actions">${pendingRevision(question)?.status === 'pending' ? button('ตรวจร่างข้อสอบ','review','btn secondary','',question.id)
      : button('แก้ไข','edit','btn secondary','edit',question.id)}</div></article>`
  ).join('')}</div>` : empty('ไม่พบข้อสอบที่ตรงกัน','ลองเปลี่ยนคำค้นหรือล้างตัวกรอง')}`;
}

function facultyBank(state,filters) {
  return heading('คลังข้อสอบ','สร้างและแก้โจทย์แบบเลือกคำตอบที่ดีที่สุดหนึ่งข้อ',planLink() + button('สร้างข้อสอบ','new','btn primary','plus')) +
    `<section class="card bank"><div class="bank-toolbar"><div class="bank-filters">
    <label class="search-label"><span class="sr-only">ค้นข้อสอบ</span>${icon('search',18)}<input id="bank-search" type="search" placeholder="ค้นชื่อ รหัส หรือคำสำคัญ" value="${esc(filters.search)}"></label>
    <label><span class="sr-only">กรองตามหัวข้อ</span><select id="bank-clo"><option value="">ทุก CLO</option>
    ${CLOS.map(item => `<option value="${esc(item.id)}"${filters.clo === item.id ? ' selected' : ''}>${esc(item.id)}</option>`).join('')}</select></label>
    <label><span class="sr-only">กรองตามสถานะ</span><select id="bank-status"><option value="">ทุกสถานะ</option>
    ${Object.entries(STATUS).filter(([key]) => key !== 'superseded').map(([key,label]) => `<option value="${key}"${filters.status === key ? ' selected' : ''}>${label}</option>`).join('')}
    </select></label><label><span class="sr-only">กรองระดับโจทย์</span><select id="bank-skill">${skillOptions(filters.skillLevel,{empty:'ทุกระดับ',unclassified:true})}</select></label>${button('ล้างตัวกรอง','clear-filters','btn quiet')}</div>
    ${state.mockGenerated ? badge('เพิ่มร่างจำลองแล้ว','violet') : button('เพิ่มร่างจำลองจาก AI','mock','btn secondary','sparkle')}</div>
    <div id="bank-results">${bankResults(state,filters)}</div></section>`;
}

function facultyQueue(state) {
  const queue = pendingQuestions(state);
  return heading('ตรวจข้อสอบ','อ่านโจทย์ ตัวเลือก และเหตุผลก่อนอนุมัติให้ใช้ฝึก',routeLink('faculty','bank','ไปที่คลังข้อสอบ','btn secondary','chevron')) +
    (queue.length ? `<div class="queue-list">${queue.map(item => reviewCard(item)).join('')}</div>` :
      empty('ตรวจร่างครบแล้ว','ข้อสอบที่ส่งมาตรวจจากคลังจะแสดงที่นี่',routeLink('faculty','bank','ไปที่คลังข้อสอบ')));
}

function skillField(revision,name) {
  const suggestion = revision?.skillSuggestion;
  return '<label class="field">ระดับทักษะที่โจทย์ประเมิน<select name="' + name + '">' +
    skillOptions(revision?.skillLevel) + '</select></label>' +
    (suggestion ? '<p class="simulation-caption">ระดับที่เสนอ ' + esc(skillLabel(suggestion.level)) + ' · ' +
      esc(suggestion.reason) + '</p>' : '');
}

function reviewBody(question) {
  const draft = pendingRevision(question);
  return `<p class="simulation-caption">${esc(SIMULATION_NOTICE)}</p><div class="question-meta">${cloChip(draft.clo)}${statusBadge(draft.status)}${badge(sourceLabel(draft.source),'violet')}
    <span>${esc(draft.id)} · ${formatDate(draft.updatedAt)}</span></div><p class="question-stem">${esc(draft.stem)}</p>
    <ol class="review-options" type="A">${draft.choices.map((choice,index) => `<li${draft.answer === index ? ' class="correct"' : ''}>${esc(choice)} ${draft.answer === index ? badge('คำตอบที่ถูก','teal') : ''}</li>`).join('')}</ol>
    <div class="feedback teal"><strong>คำตอบ ${letter(draft.answer)}</strong><p>${esc(draft.rationale)}</p></div>
    ${questionPlanEvidence(draft.planLink)}
    ${question.activeRevisionId ? '<p class="muted">เมื่ออนุมัติ ฉบับนี้จะใช้คำนวณคะแนนแทนฉบับเดิม ชุดที่เริ่มแล้วจะใช้โจทย์เดิมจนจบ</p>' : ''}
    <form data-form="return" data-id="${esc(question.id)}">${skillField(draft,'review-skill-level')}<label class="field">ข้อเสนอแนะสำหรับการแก้ไข
    <textarea name="note" rows="2" maxlength="800" placeholder="ระบุจุดที่ควรปรับ"></textarea></label>
    <div class="form-error" data-error role="alert"></div><div class="actions">
    <button class="btn secondary" type="submit">ส่งกลับแก้ไข</button>${button('อนุมัติ','approve','btn primary','check',question.id)}</div></form>`;
}

function editorBody(question,planDraft) {
  const revision = question ? pendingRevision(question) ?? activeRevision(question) : planDraft;
  const field = (label,name,max,rows = 0) => `<label class="field">${label}${rows
    ? `<textarea name="${name}" rows="${rows}" maxlength="${max}">${esc(revision?.[name])}</textarea>`
    : `<input name="${name}" maxlength="${max}" value="${esc(revision?.[name])}">`}</label>`;
  return `<p class="simulation-caption">${esc(SIMULATION_NOTICE)}</p>
    <p class="muted">ใช้ข้อมูลสมมติเท่านั้น งดใส่ข้อมูลส่วนตัวหรือข้อมูลผู้ป่วยจริง</p>
    ${revision?.planLink && revision.id ? `<p class="simulation-caption">ข้อสอบฉบับ ${esc(revision.id)}</p>` : ''}
    ${questionPlanEvidence(revision?.planLink)}
    ${planDraft?.planMessage ? `<p class="muted">${esc(planDraft.planMessage)} เช่น ระบุว่า “หาก … จะ …”</p>` : ''}
    ${question?.activeRevisionId ? '<p class="muted">การแก้ไขจะสร้างฉบับใหม่ ฉบับเดิมยังใช้ฝึกจนกว่าจะอนุมัติฉบับใหม่</p>' : ''}
    ${revision?.reviewNote ? `<div class="feedback amber"><strong>ข้อเสนอแนะจากผู้ตรวจ</strong><p>${esc(revision.reviewNote)}</p></div>` : ''}
    <form data-form="editor" data-id="${esc(question?.id)}">${field('ชื่อข้อสอบ','title',100)}
    <label class="field">ผลลัพธ์การเรียนรู้<select name="clo"><option value="">เลือก CLO</option>${CLOS.map(clo =>
    `<option value="${clo.id}"${revision?.clo === clo.id ? ' selected' : ''}>${esc(clo.id + ' · ' + clo.name)}</option>`).join('')}</select></label>
    ${skillField(revision,'skillLevel')}
    ${field('โจทย์','stem',1200,4)}<fieldset class="editor-options"><legend>ตัวเลือกคำตอบ</legend><p class="muted">เลือกวงกลมข้างตัวเลือกที่ถูกต้อง</p>
    ${Array.from({length:5},(_,index) => `<div class="editor-option"><label class="answer-picker"><input type="radio" name="answer" value="${index}"${index === revision?.answer ? ' checked' : ''}>
    <span class="sr-only">กำหนดให้ข้อ ${letter(index)} ถูกต้อง</span></label><label class="field"><span>ตัวเลือก ${letter(index)}</span>
    <textarea name="option${index}" rows="2" maxlength="350">\n${esc(revision?.choices[index])}</textarea></label></div>`).join('')}</fieldset>
    ${field('คำอธิบายคำตอบ','rationale',1000,3)}
    ${revision?.planLink ? `<label class="plan-check"><input type="checkbox" name="plan-alignment"${planDraft ? ' checked' : ''}>
      ยืนยันว่าฉบับนี้ยังวัดหัวข้อเดิม</label><p class="muted">เมื่อเปลี่ยนโจทย์ ตัวเลือก หรือเฉลย ให้ยืนยันก่อนนับผลต่อกับหัวข้อนี้ การเปลี่ยน CLO จะแยกผลออกเสมอ</p>` : ''}<div class="form-error" data-error tabindex="-1"></div><div class="actions">
    <button class="btn secondary" name="mode" value="draft" type="submit">บันทึกฉบับร่าง</button><button class="btn primary" name="mode" value="pending" type="submit">ส่งตรวจ</button></div></form>`;
}

return { STATUS, facultyOverview, facultyAnalytics, bankResults, facultyBank, facultyQueue, reviewBody, editorBody };
})();
const module0 = (() => {
const { dataCenter, readBackupFile } = module1;
const { facultyItems, filteredItems, itemFilters, itemResults, itemsCsv } = module18;
const { demoPrint } = module21;
const { savedLabel, savedList, toggleSavedQuestion } = module23;
const { skillPanelResults } = module19;
const { templateSkill, UNCLASSIFIED_SKILL, validSkill } = module5;
const { CLOS, DEMO_STUDENT, SIM_AI, STORAGE_KEY, studentName } = module3;
const { exportCsv } = module24;
const { backupText, openDemo, readBackup } = module13;
const { advanceSession, currentSession, pendingQuestions, pendingRevision, practiceItems, reviewQuestion, saveQuestion, selectAnswer, skipQuestion, startSession, submitAnswer } = module4;
const { simulatedContent } = module10;
const { MENUS, button, esc, icon, shell } = module17;
const { studentDashboard, studentJourney, studentMastery } = module25;
const { practiceLabel, studentPractice } = module26;
const { HISTORY_PAGE_SIZE, attemptCount, attemptRows, facultyLearner, facultyLearners, filteredAttempts, learnerRoster, noAttempts } = module27;
const { createRoomWorkspace } = module28;
const { roomActivityBody, roomActivityText } = module29;
const { createPlanWorkspace } = module33;
const { facultyPlan, planRoute } = module39;
const { savePlanQuestion } = module16;
const { bankResults, editorBody, facultyAnalytics, facultyBank, facultyOverview, facultyQueue, reviewBody } = module40;






















const app = document.querySelector('#app');
const announcements = document.querySelector('#announcements');
const store = openDemo({
  getItem: key => window.localStorage.getItem(key),
  setItem: (key,value) => window.localStorage.setItem(key,value)
});
let snapshot = store.load();
let state = snapshot.state;
const emptyFilters = () => ({search:'',clo:'',status:'',skillLevel:''});
let skillFilters = {};
let filters = emptyFilters();
let itemView = itemFilters();
let dataPreview = null;
let dataStatus = '';
let dataRequest = 0;
let learnerSearch = '';
const emptyAttemptFilters = () => ({scope:'all',clo:'',origin:'',skillLevel:''});
let attemptFilters = emptyAttemptFilters();
let attemptShown = HISTORY_PAGE_SIZE;
let route = parseRoute();
let activeDialog;
let toastTimer;
let externalUpdate = false;
let pendingMutations = 0;
const planner = createPlanWorkspace({
  state:() => state,path:() => route.page === 'plan' ? route.id : null,
  go:(id,focus) => go('faculty','plan',id,false,focus), mutate, download,
  refresh:refreshOnNavigation,notify:message,
  editor:(draft,target) => showDialog('ร่างข้อสอบจากแผน',editorBody(undefined,draft),target,{planDraft:draft})
});
const rooms = createRoomWorkspace({
  state:() => state,route:() => route,href:() => location.href,print:openPrint,
  editActivity:(draft,target) => showDialog('ปรับกิจกรรมจากผลห้อง',roomActivityBody(draft),target,{roomActivity:draft}),
  go:(role,id,focus) => go(role,'rooms',id,false,focus),render,download,
  mutate:change => mutate(change,{requireRoomSpace:true}),
  notify:(text,error = false) => message(text,error ? 'rose' : 'teal')
});
const key = ({ role,page,id,feedback }) => [role,page,id,feedback ? 'feedback' : ''].filter(Boolean).join('/');

function parseRoute() {
  const parts = location.hash.slice(1).split('/');
  const [role,page,id,view] = parts;
  if ((role === 'faculty' || role === 'student') && page === 'rooms') return {role,page,id:parts.slice(2).join('/')};
  if (role === 'faculty' && page === 'data') return {role,page,id:''};
  if (role === 'faculty' && page === 'items') return {role,page,id:''};
  if (role === 'faculty' && page === 'plan') return {role,page,id:parts.slice(2).join('/')};
  if (role === 'faculty' && page === 'learners') {
    return {role,page,id:parts.slice(2).join('/').toUpperCase()};
  }
  if (!Object.hasOwn(MENUS,role) || !MENUS[role].some(item => item[0] === page)) return {role:'student',page:'dashboard'};
  return {role,page,id:page === 'practice' && /^P\d+$/.test(id ?? '') ? id : '',feedback:view === 'feedback'};
}

function useRoute(next) {
  if (key(next) !== key(route)) {
    planner.cancelRead();
    rooms.cancelRead();
    clearDataPreview();
    skillFilters = {};
  }
  if (next.page === 'learners' && key(next) !== key(route)) {
    attemptFilters = emptyAttemptFilters();
    attemptShown = HISTORY_PAGE_SIZE;
  }
  route = next;
}

function render() {
  const learner = route.page === 'learners' && route.id && state.students.find(student => student.id === route.id);
  const views = {
    dashboard: () => studentDashboard(state), journey: () => studentJourney(state),
    practice: () => studentPractice(state,route.id,route.feedback), mastery: () => studentMastery(state,skillFilters),
    overview: () => facultyOverview(state), analytics: () => facultyAnalytics(state,skillFilters),
    items: () => facultyItems(state,itemView),
    data: () => dataCenter(snapshot,dataPreview,dataStatus),
    bank: () => facultyBank(state,filters), queue: () => facultyQueue(state),
    rooms: () => rooms.render(state,route.role,route.id),
    plan: () => facultyPlan(state,planRoute(state,route.id),planner.view,snapshot.mode),
    learners: () => route.id ? facultyLearner(state,learner,snapshot.mode,attemptFilters,skillFilters) : facultyLearners(state,learnerSearch)
  };
  const view = views[route.page]();
  const content = route.page === 'dashboard' ? view : '<div class="container inner-page">' + view + '</div>';
  app.innerHTML = shell(route.role,route.page,content,pendingQuestions(state).length,snapshot.warning,
    snapshot.mode === 'recovery' ? button('ดาวน์โหลดข้อมูลสำรอง JSON','backup','btn secondary','download') : '',snapshot.mode);
  const title = route.page === 'learners'
    ? learner ? studentName(learner) + ' · ' + learner.id : route.id ? 'ไม่พบผู้เรียน' : 'ผลรายบุคคล'
    : route.page === 'data' ? 'ศูนย์ข้อมูล' : route.page === 'items' ? 'วิเคราะห์รายข้อ' : route.page === 'rooms' ? 'ห้องทดลอง' : route.page === 'plan' ? 'แผนการสอนและ AI' : MENUS[route.role].find(item => item[0] === route.page)[1];
  document.title = title + ' | MasteryOS · เดโมฝึกเภสัชบำบัด';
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
    ? activeDialog.roomActivity
      ? 'มีข้อมูลใหม่จากอีกแท็บ ร่างนี้ยังใช้ชุดผลตอนเปิด ดาวน์โหลดร่างนี้ได้ตามเดิม'
      : 'มีข้อมูลใหม่จากอีกแท็บ เก็บข้อความที่กรอกก่อนปิด แล้วเปลี่ยนหน้าเพื่อรับข้อมูลล่าสุด'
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
  useRoute(next);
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
  if ((current.mode ?? 'daily') === options.mode && (!options.revisionId || current.items[0].revisionId === options.revisionId) && ['clo','skillLevel','questionId'].every(field =>
    (current[field] ?? '') === (options[field] ?? ''))) {
    go('student','practice');
    return;
  }
  if (options.mode === 'retry' || options.mode === 'level') {
    showDialog('มีชุดฝึกค้างอยู่','<p>ทำชุดที่ค้างไว้ให้จบก่อนเริ่มชุดใหม่ ชุดเดิมยังอยู่ครบ</p><div class="actions">' +
      button('ฝึกชุดเดิมต่อ','resume','btn primary') + button('ปิด','close','btn quiet') + '</div>',trigger);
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

function openPrint(report) {
  document.querySelector('#print-output')?.remove();
  const output = document.createElement('div');
  output.id = 'print-output';
  output.innerHTML = report;
  document.body.append(output);
  window.print();
}

window.addEventListener('afterprint',() => document.querySelector('#print-output')?.remove());

function clearDataPreview(status = '') {
  dataRequest++;
  dataPreview = null;
  dataStatus = status;
}

async function selectBackup(file) {
  clearDataPreview(file ? 'กำลังตรวจไฟล์สำรอง' : '');
  render();
  if (!file || snapshot.mode !== 'ready') return;
  const request = dataRequest;
  const expected = {raw:snapshot.raw,generation:snapshot.generation};
  try {
    const incoming = await readBackupFile(file);
    if (request !== dataRequest) return;
    dataPreview = {state:incoming,name:file.name,expected};
    dataStatus = 'ตรวจไฟล์แล้ว กรุณาตรวจจำนวนรายการก่อนกู้คืน';
    render();
    document.querySelector('#data-preview-heading')?.focus();
  } catch (error) {
    if (request !== dataRequest) return;
    dataStatus = error.message;
    render();
    document.querySelector('#data-file')?.focus();
  }
}

function resetWorkspaces() {
  planner.reset();
  rooms.reset();
  filters = emptyFilters();
  itemView = itemFilters();
  skillFilters = {};
  attemptFilters = emptyAttemptFilters();
  learnerSearch = '';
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
  if (route.page === 'rooms' && rooms.handlesAction(action)) return rooms.action(action,target);
  if (route.page === 'plan' && planner.action(action,target)) return;
  switch (action) {
    case 'close': closeDialog(); return;
    case 'room-activity-select': {
      const text = activeDialog?.roomActivity && activeDialog.dialog.querySelector('#room-activity-text');
      if (text?.value) {
        text.focus();
        text.select();
      }
      return;
    }
    case 'plan-source':
      closeDialog();
      go('faculty','plan',id + '/questions');
      return;
    case 'resume': closeDialog(); go('student','practice'); return;
    case 'start': return requestPractice({mode:'daily'},target);
    case 'start-clo': return requestPractice({mode:'clo',clo:id},target);
    case 'bookmark': {
      if (route.role !== 'student' || !['practice','journey'].includes(route.page)) return;
      const [questionId,revisionId] = id.split(':');
      const {result,saved} = await mutate(draft => ({marked:toggleSavedQuestion(draft,{questionId,revisionId})}),{requireSpace:'พื้นที่เบราว์เซอร์ไม่พอสำหรับบันทึกข้อทบทวน ข้อมูลเดิมยังอยู่'});
      if (origin !== location.hash) return;
      if (route.page === 'journey') {
        const inside = target.closest('#saved-questions');
        document.querySelector('#saved-questions').innerHTML = savedList(state);
        if (inside) document.querySelector('#saved-heading')?.focus();
      }
      for (const control of document.querySelectorAll('[data-action="bookmark"]')) {
        if (control.dataset.id !== id) continue;
        control.setAttribute('aria-pressed',String(result.marked));
        control.querySelector('span').textContent = savedLabel(result.marked);
      }
      message(result.marked ? (saved ? 'บันทึกข้อไว้ทบทวนแล้ว' : 'บันทึกข้อไว้ในแท็บนี้ชั่วคราว') : 'นำข้อออกจากรายการแล้ว');
      return;
    }
    case 'open-saved':
      if (route.role === 'student') go('student','journey','',false,'#saved-heading');
      return;
    case 'next-review':
      if (route.role === 'student') return requestPractice({mode:'review'},target);
      return;
    case 'retry-exact': {
      if (route.role !== 'student') return;
      const [questionId,revisionId] = id.split(':');
      return requestPractice({mode:'retry',questionId,revisionId},target);
    }
    case 'item-bank':
      if (route.page === 'items' && question) {
        filters = {...emptyFilters(),search:id,status:'approved'};
        go('faculty','bank');
      }
      return;
    case 'item-room':
      if (route.page === 'items') {
        const [questionId,revisionId] = id.split(':');
        rooms.prefill(questionId,revisionId);
        go('faculty','rooms','new');
      }
      return;
    case 'item-csv':
      if (route.page === 'items') download(itemsCsv(filteredItems(state,itemView),itemView),'text/csv;charset=utf-8','MasteryOS-item-analysis.csv');
      return;
    case 'print-report':
      if (route.role === 'faculty' && ['overview','analytics','items','learners'].includes(route.page) &&
        (route.page !== 'learners' || state.students.some(student => student.id === route.id))) {
        openPrint(demoPrint(state,{page:route.page,person:route.page === 'learners' ? route.id : '',
          filters:route.page === 'items' ? itemView : undefined,
          skillScope:['learners','analytics'].includes(route.page) ? skillFilters : {}}));
      }
      return;
    case 'retry-question':
      if (route.role === 'student') return requestPractice({mode:'retry',questionId:id},target);
      return;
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
      const skillLevel = activeDialog?.dialog.querySelector('[name="review-skill-level"]')?.value;
      const result = await mutate(draft => {
        checkedRevision(draft,id,revisionId);
        return reviewQuestion(draft,id,'approve','',undefined,{skillLevel});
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
    case 'data-export':
      if (route.page === 'data') download(backupText(state,snapshot.generation),'application/json','MasteryOS-backup.json');
      return;
    case 'data-download-previous':
      if (route.page === 'data' && snapshot.previous) download(backupText(snapshot.previous.state,snapshot.previous.generation),
        'application/json','MasteryOS-before-replacement.json');
      return;
    case 'data-cancel':
      if (route.page === 'data') {
        clearDataPreview('ยกเลิกการกู้คืนแล้ว');
        render();
        document.querySelector('#data-file')?.focus();
      }
      return;
    case 'data-previous':
      if (route.page === 'data' && snapshot.mode === 'ready' && snapshot.previous) {
        const {raw,generation,previous} = snapshot;
        dataPreview = {state:readBackup(backupText(previous.state,previous.generation)),
          name:'สำเนาก่อนการแทนที่ครั้งล่าสุด',expected:{raw,generation}};
        dataStatus = '';
        render();
        document.querySelector('#data-preview-heading')?.focus();
      }
      return;
    case 'data-restore':
      if (route.page === 'data' && dataPreview) {
        const {state:restore,expected} = dataPreview;
        try {
          const result = await mutate(() => true,{restore,expected});
          resetWorkspaces();
          clearDataPreview('กู้คืนข้อมูลแล้ว');
          finishChange(result,'กู้คืนข้อมูลทั้งหมดแล้ว','',origin);
        } catch (error) {
          clearDataPreview(error.message);
          if (route.page === 'data') {
            render();
            document.querySelector('#data-file')?.focus();
          }
        }
      }
      return;
    case 'backup':
      try { download(store.backup(snapshot),'application/json','masteryos-demo-backup.json'); }
      catch { throw Error('ไม่มีข้อมูลสำรองที่อ่านได้'); }
      return;
    case 'reset':
      confirmation('คืนค่าข้อมูลจำลองหรือไม่?', 'ผลการฝึกและข้อสอบในเบราว์เซอร์จะกลับเป็นข้อมูลตั้งต้น ระบบจะเก็บสำเนาข้อมูลปัจจุบันไว้ก่อนคืนค่า',
        'คืนค่าข้อมูลจำลอง','confirm-reset',target,button('ดาวน์โหลดข้อมูลสำรอง JSON','backup','btn secondary','download') +
          '<a class="btn quiet" href="#faculty/data">เปิดศูนย์ข้อมูล</a>');
      return;
    case 'confirm-reset': {
      const result = await mutate(() => true,{reset:true});
      resetWorkspaces();
      clearDataPreview();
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
        simulatedContent.forEach((item,index) => saveQuestion(draft,{...item,...templateSkill(index),source:SIM_AI}));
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
    case 'jump-to-skills': {
      const heading = document.querySelector('#skill-heading');
      if (!heading) return;
      heading.focus({preventScroll:true});
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      heading.scrollIntoView({block:'start',behavior:reduceMotion ? 'instant' : 'smooth'});
      return;
    }
    case 'clear-skill-filters': {
      const clo = document.querySelector('#skill-clo');
      const level = document.querySelector('#skill-filter');
      clo.value = level.value = '';
      skillFilters = {};
      renderSkillResults();
      clo.focus();
      return;
    }
    case 'clear-learners': {
      const search = document.querySelector('#learner-search');
      search.value = '';
      updateLearners('');
      search.focus();
      return;
    }
    case 'show-missed': {
      attemptFilters = {...emptyAttemptFilters(),scope:'missed'};
      for (const [element,field] of Object.entries(attemptFields)) {
        document.querySelector('#' + element).value = attemptFilters[field];
      }
      updateAttempts();
      const heading = document.querySelector('#attempt-heading');
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    case 'more-attempts': {
      const rows = filteredAttempts(state,route.id,attemptFilters);
      const offset = attemptShown;
      if (rows.length <= offset) return;
      document.querySelector('#attempt-list').insertAdjacentHTML('beforeend',attemptRows(rows,offset));
      attemptShown += HISTORY_PAGE_SIZE;
      updateAttemptCount(rows);
      document.querySelector('[data-attempt-index="' + offset + '"]')?.focus();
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

function updateItemFilters(target) {
  if (route.page !== 'items') return;
  const field = {'item-search':'search','item-clo':'clo','item-skill':'skillLevel','item-person':'person','item-missed':'missed'}[target.id];
  if (!field) return;
  itemView[field] = target.value;
  document.querySelector('#item-results').innerHTML = itemResults(state,itemView);
}

function updateBank(event) {
  const field = { 'bank-search':'search','bank-clo':'clo','bank-status':'status','bank-skill':'skillLevel' }[event.target.id];
  if (!field) return;
  filters[field] = event.target.value;
  document.querySelector('#bank-results').innerHTML = bankResults(state,filters);
}
function updateLearners(search) {
  learnerSearch = search;
  const roster = learnerRoster(state,search);
  document.querySelector('#learner-count').textContent = roster.count;
  document.querySelector('#learner-results').innerHTML = roster.html;
}

const attemptFields = { 'attempt-scope':'scope','attempt-clo':'clo','attempt-origin':'origin','attempt-skill':'skillLevel' };
function updateAttemptCount(rows) {
  document.querySelector('#attempt-count').textContent = attemptCount(attemptShown,rows.length);
  document.querySelector('#attempt-more').hidden = attemptShown >= rows.length;
}

function updateAttempts() {
  const rows = filteredAttempts(state,route.id,attemptFilters);
  attemptShown = HISTORY_PAGE_SIZE;
  const hasAttempts = state.attempts.some(item => item.studentId === route.id);
  document.querySelector('#attempt-list').innerHTML = rows.length ? attemptRows(rows) : noAttempts(hasAttempts);
  updateAttemptCount(rows);
}

function updateSkillPanel(target) {
  const field = target.id === 'skill-clo' ? 'clo' : target.id === 'skill-filter' ? 'skillLevel' : null;
  if (!field) return;
  skillFilters[field] = target.value;
  renderSkillResults();
}

function renderSkillResults() {
  const context = route.page === 'mastery' ? 'student' : route.page === 'analytics' ? 'cohort' : 'learner';
  const ids = context === 'cohort' ? state.students.map(student => student.id)
    : [context === 'student' ? DEMO_STUDENT : route.id];
  document.querySelector('#skill-results').innerHTML = skillPanelResults(state,ids,context,skillFilters);
  document.querySelector('#skill-update').textContent = 'แสดงผล ' + (skillFilters.clo || 'ทุก CLO') + ' ' +
    (validSkill(skillFilters.skillLevel) ? 'ระดับ ' + skillFilters.skillLevel : skillFilters.skillLevel ? 'ยังไม่จัดระดับ' : 'ทุกระดับ');
}

document.addEventListener('input', event => {
  const {form,name} = event.target;
  if (activeDialog?.roomActivity && form?.dataset.form === 'room-activity-download' &&
      form.closest('dialog') === activeDialog.dialog && (name === 'activity' || name === 'followup')) {
    const copy = form.querySelector('#room-activity-copy');
    if (!copy.hidden) {
      copy.hidden = true;
      form.querySelector('#room-activity-text').value = '';
      form.querySelector('#room-activity-status').textContent = 'แก้ไขร่างแล้ว กดยืนยันอีกครั้งเพื่อสร้างข้อความฉบับล่าสุด';
    }
    return;
  }
  if (route.page === 'rooms') rooms.input(event.target);
  if (event.target.id === 'bank-search') updateBank(event);
  if (event.target.id === 'item-search') updateItemFilters(event.target);
  if (event.target.id === 'learner-search') updateLearners(event.target.value);
  if (route.page === 'plan') planner.input(event.target);
});
document.addEventListener('change', async event => {
  if (route.page === 'data' && event.target.id === 'data-file') return selectBackup(event.target.files[0]);
  if (route.page === 'rooms') {
    try { await rooms.change(event.target); } catch (error) { showError(error); }
    return;
  }
  updateSkillPanel(event.target);
  if (event.target.id !== 'item-search') updateItemFilters(event.target);
  if (event.target.id === 'plan-file-input' && route.page === 'plan') {
    const file = event.target.files[0];
    if (file) event.target.value = '';
    await planner.fileSelected(file);
    return;
  }
  if (route.page === 'plan') planner.input(event.target);
  if (event.target.id !== 'bank-search') updateBank(event);
  const attemptField = attemptFields[event.target.id];
  if (attemptField) {
    attemptFilters[attemptField] = event.target.value;
    updateAttempts();
  }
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
    if (operation === 'room-activity-download') {
      const draft = activeDialog?.roomActivity;
      if (!draft || route.role !== 'faculty' || route.page !== 'rooms' || route.id !== draft.roomId ||
          form.closest('dialog') !== activeDialog.dialog) return;
      const text = roomActivityText(draft,value('activity'),value('followup'));
      const copyText = form.querySelector('#room-activity-text');
      const status = form.querySelector('#room-activity-status');
      copyText.value = text;
      form.querySelector('#room-activity-copy').hidden = false;
      status.textContent = '';
      download(text,'text/plain;charset=utf-8','MasteryOS-activity-' + draft.roomId + '.txt');
      status.textContent = 'ขอดาวน์โหลดแล้ว ตรวจดูไฟล์ในเบราว์เซอร์ก่อนปิดร่าง';
      copyText.focus();
      return;
    }
    if (route.page === 'rooms' && rooms.handlesForm(operation)) {
      if (event.submitter) event.submitter.disabled = true;
      try { await rooms.submit(operation,form,value); }
      finally { if (event.submitter) event.submitter.disabled = false; }
      return;
    }
    if (route.page === 'plan' && planner.handlesForm(operation)) {
      if (event.submitter) event.submitter.disabled = true;
      try { await planner.submit(operation,value,data,event.submitter); }
      finally { if (event.submitter) event.submitter.disabled = false; }
      return;
    }
    if (operation === 'switch-learner') {
      const id = value('student');
      if (id !== route.id && state.students.some(student => student.id === id)) go('faculty','learners',id);
      return;
    }
    if (operation === 'preview') {
      const preview = data.has('choice') ? {choice:index('choice'),revisionId:form.dataset.revision} : undefined;
      await requestPractice({mode:'daily',preview},event.submitter);
    }
    if (operation === 'skill-practice' && route.role === 'student') {
      const chosen = value('skillLevel');
      if (chosen && chosen !== UNCLASSIFIED_SKILL.id && !validSkill(chosen)) throw Error('เลือกระดับโจทย์จากรายการ');
      await requestPractice({mode:'level',clo:value('clo') || undefined,skillLevel:chosen},event.submitter);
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
      const planDraft = activeDialog?.planDraft;
      if (event.submitter) event.submitter.disabled = true;
      let result;
      try { result = await mutate(draft => savePlanQuestion(draft,{
        title:value('title'),clo:value('clo'),stem:value('stem'),rationale:value('rationale'),
        skillLevel:data.has('skillLevel') ? value('skillLevel') : planDraft?.skillLevel,skillSuggestion:planDraft?.skillSuggestion,
        answer:index('answer'),choices:Array.from({length:5},(_,i) => value('option' + i)), source:planDraft?.source
      },form.dataset.id,submit,{origin:planDraft?.planLink,keepAlignment:data.has('plan-alignment')}));
      } finally { if (event.submitter) event.submitter.disabled = false; }
      const name = result.result.revisions.some(item => item.planLink) ? ' ' + result.result.id : '';
      filters = emptyFilters();
      finishChange(result,submit ? 'ส่งข้อสอบให้ตรวจแล้ว' + name : 'บันทึกฉบับร่างแล้ว' + name,
        (submit ? 'ส่งตรวจสำหรับการใช้งานชั่วคราวแล้ว' : 'เก็บฉบับร่างสำหรับการใช้งานชั่วคราวแล้ว') + name,origin);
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
    if ((operation === 'editor' || operation === 'skill-practice' || operation === 'room-activity-download' ||
      planner.handlesForm(operation) || rooms.handlesForm(operation)) && field?.isConnected) field.focus();
  }
});

document.addEventListener('focusin', event => {
  const main = event.target.closest('#main');
  if (!main || main === event.target || event.target.closest('[data-feedback], [data-first-missed], #skill-heading')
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
  useRoute(next);
  render();
  if (route.feedback) focusAnswerReview();
  else focusMain();
});

render();
if (route.feedback) focusAnswerReview();

return {  };
})();
})();