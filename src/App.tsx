import { useCallback, useEffect, useRef, useState } from 'react';
import { APP_VERSION } from './config/appVersion';
import { useGameEngine } from './engine/useGameEngine';
import {
  checkForAppUpdate,
  getSkippedVersion,
  setSkippedVersion,
  type VersionCheckResult,
} from './engine/versionCheck';
import { NORMAL_TASKS } from './data/tasks';
import { RANKS } from './data/ranks';
import { PixelStage } from './components/PixelStage';
import { HudBar } from './components/HudBar';
import { DialogueBox } from './components/DialogueBox';
import { EndingModal } from './components/EndingModal';
import { AlmanacModal } from './components/AlmanacModal';
import { TutorialModal } from './components/TutorialModal';
import { IntroSlideshow } from './components/IntroSlideshow';
import { UpdateModal } from './components/UpdateModal';

const CONFETTI_COLORS = ['#5B6CFF', '#2EC4B6', '#FFC145', '#FF6B6B', '#B8B5FF'];
const INTRO_SEEN_KEY = 'survive_corp_bd_intro_seen_v1';

function loadIntroSeen(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(INTRO_SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveIntroSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(INTRO_SEEN_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
}

function formatOrdinalCo(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th Co.`;
  switch (n % 10) {
    case 1:
      return `${n}st Co.`;
    case 2:
      return `${n}nd Co.`;
    case 3:
      return `${n}rd Co.`;
    default:
      return `${n}th Co.`;
  }
}

export function App() {
  const {
    phase,
    stats,
    day,
    rankIndex,
    xp,
    promotionChance,
    canAttemptPromotion,
    regenLevel,
    luckLevel,
    regenCost,
    luckCost,
    regenPerTick,
    luckBonus,
    almanacBonus,
    statBonus,
    lastFiredRankIndex,
    interviewScenario,
    interviewNode,
    currentRank,
    nextRank,
    totalRanks,
    currentScenario,
    currentNode,
    isDialogueOpen,
    companyNumber,
    completedTaskIds,
    totalTasksCompleted,
    deskTasks,
    sleepingDesks,
    promotionSequence,
    history,
    unlockedEndings,
    endingTriggerCounts,
    allEndings,
    activeEnding,
    lastNotice,
    isMuted,
    bgmTrackIndex,
    bgmTrackName,
    bgmTrackCount,
    startGame,
    selectChoice,
    doNormalTask,
    doPartTimeJob,
    collectDeskTask,
    wakeSleepingDesk,
    openDialogue,
    closeDialogue,
    attemptPromotion,
    dismissPromotionSequence,
    buyRegenUpgrade,
    buyLuckUpgrade,
    selectInterviewChoice,
    restartGame,
    goToTitle,
    resetProgression,
    toggleMute,
    cycleBgmTrack,
    inspectPositionEasterEgg,
    isTutorialOpen,
    activeTutorialMilestone,
    tutorialEnabled,
    openTutorial,
    openFullTutorialGuide,
    closeTutorial,
    toggleTutorialEnabled,
    currentCompany,
    dayPhase,
    shiftMinutes,
    shiftTimeLabel,
    activeTapTask,
    tapWorkTask,
    workSpeed,
    workSpeedCost,
    isMaxWorkSpeed,
    buyWorkSpeedUpgrade,
    taskQueue,
    maxQueueSize,
    queueUpgradeCost,
    isMaxQueueSize,
    buyQueueUpgrade,
    morningWeather,
    morningSummary,
    beginNewDay,
    isRepeatCompany,
    currentCompanyPastFailures,
    repeatCompanyNote,
    isTimeRigidCompany,
  } = useGameEngine();

  const [showIntro, setShowIntro] = useState(() => !loadIntroSeen());
  const [isInterviewDropping, setIsInterviewDropping] = useState(false);
  const interviewDropTimerRef = useRef<number | null>(null);
  const [isAlmanacOpen, setIsAlmanacOpen] = useState(false);
  const [isTasksOpen, setIsTasksOpen] = useState(false);
  const [isSkillOpen, setIsSkillOpen] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [updateCheck, setUpdateCheck] = useState<VersionCheckResult | null>(null);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [updateDismissed, setUpdateDismissed] = useState(false);

  const runUpdateCheck = useCallback(async (force: boolean = false) => {
    setIsCheckingUpdate(true);
    try {
      const result = await checkForAppUpdate(undefined, undefined, { force });
      setUpdateCheck(result);
    } finally {
      setIsCheckingUpdate(false);
    }
  }, []);

  useEffect(() => {
    void runUpdateCheck(false);
  }, [runUpdateCheck]);

  const isUpdateRequired =
    updateCheck?.policy === 'required' && updateCheck.release !== null;

  const isUpdateModalVisible =
    phase === 'title' &&
    !showIntro &&
    updateCheck?.release !== null &&
    updateCheck !== null &&
    (isUpdateRequired ||
      (updateCheck.policy === 'optional' &&
        !updateDismissed &&
        getSkippedVersion() !== updateCheck.release.version));

  useEffect(() => {
    if (interviewDropTimerRef.current !== null) {
      window.clearTimeout(interviewDropTimerRef.current);
      interviewDropTimerRef.current = null;
    }
    setIsInterviewDropping(false);
  }, [interviewNode?.id, phase]);

  useEffect(() => {
    return () => {
      if (interviewDropTimerRef.current !== null) {
        window.clearTimeout(interviewDropTimerRef.current);
      }
    };
  }, []);

  const handleInterviewChoiceClick = (choice: Parameters<typeof selectInterviewChoice>[0]) => {
    if (isInterviewDropping) return;
    setIsInterviewDropping(true);
    interviewDropTimerRef.current = window.setTimeout(() => {
      interviewDropTimerRef.current = null;
      selectInterviewChoice(choice);
    }, 190);
  };

  const handleResetProgress = () => {
    setIsResetConfirmOpen(true);
  };

  const confirmResetProgress = () => {
    setIsResetConfirmOpen(false);
    setIsAlmanacOpen(false);
    setIsTasksOpen(false);
    setIsSkillOpen(false);
    resetProgression();
  };

  const handleCompleteIntro = () => {
    saveIntroSeen();
    setShowIntro(false);
  };

  const handleQuickTask = () => {
    const nextTask =
      NORMAL_TASKS.find((t) => !completedTaskIds.includes(t.id)) ??
      NORMAL_TASKS[0];
    if (nextTask) doNormalTask(nextTask);
  };

  return (
    <div className="portrait-shell">
      {showIntro ? (
        <IntroSlideshow onComplete={handleCompleteIntro} />
      ) : phase === 'title' ? (
        <main
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '0.9rem',
            gap: '0.8rem',
            overflowY: 'auto',
            backgroundColor: '#FFF7EC',
          }}
        >
          {/* Friendly Logo Header */}
          <div
            className="card"
            style={{
              padding: '1rem 1rem 0.9rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            <span
              className="pill"
              style={{
                background: 'linear-gradient(135deg, #2EC4B6 0%, #1E9E92 100%)',
                color: '#FFFFFF',
                fontSize: '0.72rem',
                padding: '0.28rem 0.85rem',
                boxShadow: '0 3px 10px rgba(46, 196, 182, 0.28)',
              }}
            >
              Bangladesh Edition • v{APP_VERSION} • {totalRanks} Ranks
            </span>
            <h1
              className="font-heading"
              style={{
                margin: 0,
                fontSize: '1.52rem',
                lineHeight: 1.18,
                color: '#2B2D42',
                fontWeight: 700,
              }}
            >
              Survive the Corporate Culture
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: '0.92rem',
                color: '#8D99AE',
                fontWeight: 600,
              }}
            >
              Climb from Intern to Chairman in Dhaka without getting fired.
            </p>
          </div>

          {/* Soft Illustrated Office Hero */}
          <div
            className="card"
            style={{
              flex: 1,
              minHeight: '240px',
              overflow: 'hidden',
              display: 'flex',
              padding: 0,
            }}
          >
            <PixelStage
              context="office"
              weather="sunny"
              speaker="boss"
              isSpeaking
              rankIndex={0}
              totalRanks={totalRanks}
              deskTasks={{ dgm: 'yellow', md: 'red' }}
              sleepingDesks={[]}
            />
          </div>

          {/* Primary Actions */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem', fontSize: '1.05rem' }}
              disabled={isUpdateRequired}
              onClick={() => {
                if (!isUpdateRequired) startGame();
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="6,4 20,12 6,20" />
              </svg>
              {isUpdateRequired ? 'Update Required to Play' : 'Start Career'}
            </button>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto auto',
                gap: '0.5rem',
              }}
            >
              <button
                type="button"
                className="btn btn-sunny"
                onClick={() => setIsAlmanacOpen(true)}
              >
                Collection ({unlockedEndings.length}/{allEndings.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? 'Audio Off' : 'Audio On'}
              </button>
              <button
                type="button"
                className="btn btn-coral btn-sm"
                onClick={handleResetProgress}
              >
                Reset Progress
              </button>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto auto',
                gap: '0.5rem',
              }}
            >
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{
                  backgroundColor: '#EEF0FF',
                  color: '#3F4BD8',
                }}
                onClick={openTutorial}
              >
                Tutorial
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{
                  backgroundColor: '#F3EEFF',
                  color: '#5B48E0',
                }}
                onClick={cycleBgmTrack}
                title={`BGM ${bgmTrackIndex + 1}/${bgmTrackCount}: ${bgmTrackName}`}
                aria-label={`Switch BGM track: ${bgmTrackName}`}
              >
                ♪ BGM {bgmTrackIndex + 1}/{bgmTrackCount}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowIntro(true)}
              >
                Replay Intro
              </button>
            </div>
          </div>
        </main>
      ) : phase === 'interview' && interviewNode ? (
        <main
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '0.8rem',
            gap: '0.6rem',
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#FFF7EC',
          }}
        >
          {/* Level 0 Interview Header */}
          <div
            className="card"
            style={{
              padding: '0.7rem 0.9rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.45rem',
              flexShrink: 0,
              zIndex: 2,
            }}
          >
            <div>
              <div
                className="font-heading"
                style={{ fontSize: '0.96rem', fontWeight: 700, color: '#2B2D42' }}
              >
                Level 0: Job Interview
              </div>
              <div style={{ fontSize: '0.84rem', color: '#5B6CFF', fontWeight: 700 }}>
                {formatOrdinalCo(companyNumber)} • {currentCompany.name}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#8D99AE', fontWeight: 600 }}>
                {interviewScenario.title}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.3rem' }}>
                <span
                  className="pill"
                  style={{
                    backgroundColor: '#EEF0FF',
                    color: '#3F4BD8',
                    fontSize: '0.68rem',
                    padding: '2px 8px',
                  }}
                >
                  {currentCompany.sector}
                </span>
                {currentCompany.cultureTier === 'heaven' && (
                  <span
                    className="pill"
                    style={{
                      background: 'linear-gradient(135deg, #2EC4B6 0%, #FFC145 100%)',
                      color: '#2B2D42',
                      fontSize: '0.68rem',
                      padding: '2px 8px',
                      boxShadow: '0 2px 10px rgba(46, 196, 182, 0.35)',
                    }}
                  >
                    HEAVEN CULTURE — Supportive Team!
                  </span>
                )}
                {currentCompany.cultureTier === 'hell' && (
                  <span
                    className="pill"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B6B 0%, #DC4B4B 100%)',
                      color: '#FFFFFF',
                      fontSize: '0.68rem',
                      padding: '2px 8px',
                      boxShadow: '0 2px 10px rgba(255, 107, 107, 0.4)',
                    }}
                  >
                    HELL CULTURE — Toxic Nightmare!
                  </span>
                )}
                {isRepeatCompany && repeatCompanyNote && (
                  <span
                    className="pill"
                    style={{
                      backgroundColor: '#FFF8E1',
                      color: '#D97706',
                      border: '1px solid rgba(255, 193, 69, 0.5)',
                      fontSize: '0.68rem',
                      padding: '2px 8px',
                    }}
                  >
                    {repeatCompanyNote}
                  </span>
                )}
              </div>
            </div>
            <span
              className="pill"
              style={{
                backgroundColor: '#E6F9F7',
                color: '#1E9E92',
                fontSize: '0.72rem',
              }}
            >
              Target:{' '}
              {lastFiredRankIndex !== null
                ? RANKS[Math.max(0, lastFiredRankIndex - 3)].title
                : 'Intern'}
            </span>
          </div>

          {/* Full Un-Squished Office Stage with Floating Question Window */}
          <div
            className="card"
            style={{
              flex: 1,
              minHeight: 0,
              overflow: 'hidden',
              display: 'flex',
              position: 'relative',
            }}
          >
            <PixelStage
              context={interviewNode.context}
              weather={interviewNode.weather ?? 'sunny'}
              speaker={interviewNode.speaker}
              rankIndex={
                lastFiredRankIndex !== null
                  ? Math.max(0, lastFiredRankIndex - 3)
                  : 0
              }
              totalRanks={totalRanks}
              deskTasks={{}}
              sleepingDesks={[]}
            />

            {/* Floating Interview Question & Choices (drops out when pressed) */}
            <div
              key={interviewNode.id}
              style={{
                position: 'absolute',
                left: '0.6rem',
                right: '0.6rem',
                bottom: '0.6rem',
                maxHeight: 'calc(100% - 1.2rem)',
                overflowY: 'auto',
                zIndex: 4,
                backgroundColor: 'rgba(255, 251, 244, 0.96)',
                backdropFilter: 'blur(6px)',
                borderRadius: '18px',
                border: '1.5px solid rgba(43, 45, 66, 0.1)',
                boxShadow: '0 14px 34px rgba(43, 45, 66, 0.24)',
                padding: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                transform: isInterviewDropping ? 'translateY(115%)' : 'translateY(0)',
                opacity: isInterviewDropping ? 0 : 1,
                transition: isInterviewDropping
                  ? 'transform 0.2s cubic-bezier(0.4, 0, 1, 1), opacity 0.18s ease'
                  : 'transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease',
                animation: isInterviewDropping
                  ? undefined
                  : 'sheetSlideUp 0.26s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {lastNotice && (
                <div
                  className="font-heading"
                  style={
                    lastNotice.startsWith('Resisted')
                      ? {
                          backgroundColor: '#E6F9F7',
                          border: '1px solid rgba(46, 196, 182, 0.35)',
                          borderRadius: '12px',
                          color: '#0F766E',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          padding: '0.4rem 0.65rem',
                          textAlign: 'center',
                        }
                      : {
                          backgroundColor: '#FFF0F0',
                          border: '1px solid rgba(255, 107, 107, 0.35)',
                          borderRadius: '12px',
                          color: '#DC4B4B',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          padding: '0.4rem 0.65rem',
                          textAlign: 'center',
                        }
                  }
                >
                  {lastNotice}
                </div>
              )}

              <div className="card-inset" style={{ padding: '0.65rem 0.8rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    marginBottom: '0.3rem',
                  }}
                >
                  <span
                    className="pill"
                    style={{
                      fontSize: '0.68rem',
                      backgroundColor: '#FFEAEA',
                      color: '#DC4B4B',
                    }}
                  >
                    {interviewNode.speakerName}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#8D99AE', fontWeight: 600 }}>
                    {interviewNode.speakerRole}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.38, color: '#2B2D42', fontWeight: 600 }}>
                  {interviewNode.text}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {interviewNode.choices.map((choice, idx) => (
                  <button
                    key={choice.id}
                    type="button"
                    className="choice-btn"
                    disabled={isInterviewDropping}
                    onClick={() => handleInterviewChoiceClick(choice)}
                  >
                    <span
                      className="font-heading"
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '999px',
                        backgroundColor: '#EEF0FF',
                        color: '#5B6CFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        flexShrink: 0,
                        marginTop: '1px',
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span>{choice.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      ) : (
        <>
          <HudBar
            day={day}
            companyNumber={companyNumber}
            companyName={currentCompany.name}
            department={currentCompany.department}
            cultureTier={currentCompany.cultureTier}
            isTimeRigid={isTimeRigidCompany}
            shiftTimeLabel={shiftTimeLabel}
            dayPhase={dayPhase}
            xp={xp}
            promotionChance={promotionChance}
            canAttemptPromotion={canAttemptPromotion}
            currentRank={currentRank}
            nextRank={nextRank}
            totalRanks={totalRanks}
            stats={stats}
            isMuted={isMuted}
            bgmTrackIndex={bgmTrackIndex}
            bgmTrackName={bgmTrackName}
            bgmTrackCount={bgmTrackCount}
            onAttemptPromotion={attemptPromotion}
            onQuickTask={handleQuickTask}
            onOpenDialogue={openDialogue}
            hasDialogue={Boolean(currentNode && currentScenario)}
            onToggleMute={toggleMute}
            onCycleBgmTrack={cycleBgmTrack}
            onInspectPosition={inspectPositionEasterEgg}
            onGoTitle={goToTitle}
            onOpenTutorial={openTutorial}
          />

          {/* Office Floor Stage + Floating Notice */}
          <div
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
            }}
          >
            {currentNode ? (
              <PixelStage
                context={currentNode.context}
                weather={currentNode.weather ?? morningWeather}
                speaker={currentNode.speaker}
                speakerName={currentNode.speakerName}
                isSpeaking={isTyping}
                sanity={stats.sanity}
                rankIndex={rankIndex}
                totalRanks={totalRanks}
                deskTasks={deskTasks}
                sleepingDesks={sleepingDesks}
                hasActiveTapTask={Boolean(activeTapTask)}
                onTapWork={tapWorkTask}
                onCollectDeskTask={collectDeskTask}
                onWakeSleepingDesk={wakeSleepingDesk}
                onOpenDialogue={openDialogue}
              />
            ) : (
              <PixelStage
                context="office"
                weather={morningWeather}
                speaker="boss"
                rankIndex={rankIndex}
                totalRanks={totalRanks}
                deskTasks={deskTasks}
                sleepingDesks={sleepingDesks}
                hasActiveTapTask={Boolean(activeTapTask)}
                onTapWork={tapWorkTask}
                onCollectDeskTask={collectDeskTask}
                onWakeSleepingDesk={wakeSleepingDesk}
              />
            )}

            {/* Compact Toast Banner for Day / Notice */}
            {lastNotice && !activeTapTask && (
              <div
                className="font-heading"
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  right: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(6px)',
                  border: '1px solid rgba(43, 45, 66, 0.1)',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-card)',
                  color: '#2B2D42',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  lineHeight: 1.35,
                  padding: '0.45rem 0.7rem',
                  textAlign: 'center',
                  pointerEvents: 'none',
                }}
              >
                Day {day}: {lastNotice}
              </div>
            )}

            {/* Minimal Floating Active Task Bar (never shrinks office stage) */}
            {dayPhase === 'workday' && activeTapTask && (
              <div
                style={{
                  position: 'absolute',
                  left: '0.5rem',
                  right: '0.5rem',
                  bottom: '0.45rem',
                  padding: '0.42rem 0.6rem',
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.93)',
                  backdropFilter: 'blur(6px)',
                  border: '1.5px solid rgba(91, 108, 255, 0.25)',
                  boxShadow: '0 6px 18px rgba(43, 45, 66, 0.18)',
                  zIndex: 4,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    minWidth: 0,
                  }}
                >
                  <span
                    className="pill"
                    style={{
                      backgroundColor:
                        activeTapTask.category === 'heavy'
                          ? '#FFF0F0'
                          : activeTapTask.category === 'medium'
                          ? '#FFF8E1'
                          : '#E6F9F7',
                      color:
                        activeTapTask.category === 'heavy'
                          ? '#DC4B4B'
                          : activeTapTask.category === 'medium'
                          ? '#D97706'
                          : '#1E9E92',
                      fontSize: '0.62rem',
                      padding: '1px 6px',
                      flexShrink: 0,
                    }}
                  >
                    {activeTapTask.category === 'heavy'
                      ? 'H'
                      : activeTapTask.category === 'medium'
                      ? 'M'
                      : 'L'}
                  </span>
                  <span
                    className="font-heading"
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#2B2D42',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    {activeTapTask.title}
                  </span>
                  <span
                    className="pill"
                    style={{
                      backgroundColor: shiftMinutes < 480 ? '#E6F9F7' : '#FFF0F0',
                      color: shiftMinutes < 480 ? '#1E9E92' : '#DC4B4B',
                      fontSize: '0.62rem',
                      padding: '1px 6px',
                      flexShrink: 0,
                    }}
                  >
                    {Math.min(activeTapTask.pointsRequired, Math.floor(activeTapTask.pointsDone))}/{activeTapTask.pointsRequired}
                  </span>
                  <button
                    type="button"
                    className="pill"
                    onClick={() => setIsSkillOpen(true)}
                    title={`Speed ${workSpeed} pt/s • +৳${activeTapTask.moneyReward.toLocaleString()} • +${activeTapTask.xpReward} XP`}
                    style={{
                      backgroundColor:
                        taskQueue.length >= maxQueueSize ? '#FFF0F0' : '#EEF0FF',
                      color:
                        taskQueue.length >= maxQueueSize ? '#DC4B4B' : '#3F4BD8',
                      border: 'none',
                      fontSize: '0.62rem',
                      padding: '1px 6px',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    Q {taskQueue.length}/{maxQueueSize}
                  </button>
                </div>

                <div
                  style={{
                    height: '6px',
                    backgroundColor: '#F3E9DC',
                    borderRadius: '999px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.min(
                        100,
                        Math.round((activeTapTask.pointsDone / activeTapTask.pointsRequired) * 100)
                      )}%`,
                      background:
                        shiftMinutes < 480
                          ? 'linear-gradient(90deg, #5B6CFF 0%, #2EC4B6 100%)'
                          : 'linear-gradient(90deg, #FFC145 0%, #FF6B6B 100%)',
                      borderRadius: '999px',
                      transition: 'width 0.18s linear',
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom 4-Tile Dock */}
          <nav className="bottom-dock" aria-label="Office Actions">
            {/* 1. Challenge -> Daily Desk Task List */}
            <button
              type="button"
              className="dock-tile"
              onClick={() => setIsTasksOpen(true)}
            >
              <span className="dock-badge">{totalTasksCompleted}</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B6CFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              <span className="dock-tile-label">Challenge</span>
            </button>

            {/* 2. Skill -> Promotion Factors & Politics */}
            <button
              type="button"
              className="dock-tile"
              onClick={() => setIsSkillOpen(true)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2EC4B6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              <span className="dock-tile-label">Skill</span>
            </button>

            {/* 3. Collection -> Almanac */}
            <button
              type="button"
              className="dock-tile"
              onClick={() => setIsAlmanacOpen(true)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E09F1F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              <span className="dock-tile-label">Collection</span>
            </button>

            {/* 4. Part-time job -> doPartTimeJob() */}
            <button
              type="button"
              className="dock-tile"
              onClick={doPartTimeJob}
            >
              <span className="dock-badge">!</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6B6B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              <span className="dock-tile-label">Part-time job</span>
            </button>
          </nav>
        </>
      )}

      {/* New Day Morning Arrival Overlay */}
      {phase === 'playing' && dayPhase === 'new_day' && promotionSequence.phase === 'idle' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div
            className="modal-sheet"
            style={{
              padding: '1.25rem 1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              backgroundColor: '#FFF7EC',
              textAlign: 'center',
            }}
          >
            <span
              className="pill"
              style={{
                alignSelf: 'center',
                background: 'linear-gradient(135deg, #FFC145 0%, #E09F1F 100%)',
                color: '#2B2D42',
                fontSize: '0.74rem',
                padding: '0.28rem 0.85rem',
              }}
            >
              NEW DAY • DAY {String(day).padStart(2, '0')}
            </span>

            <div>
              <h2
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: '1.22rem',
                  color: '#2B2D42',
                  lineHeight: 1.25,
                }}
              >
                {currentCompany.name}
              </h2>
              <div
                className="font-heading"
                style={{
                  fontSize: '0.84rem',
                  color: '#5B6CFF',
                  marginTop: '0.15rem',
                }}
              >
                {formatOrdinalCo(companyNumber)} • {currentCompany.department} • {currentCompany.location}
              </div>
              <div style={{ marginTop: '0.4rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.35rem' }}>
                <span
                  className="pill"
                  style={{
                    backgroundColor: '#EEF0FF',
                    color: '#3F4BD8',
                    fontSize: '0.72rem',
                  }}
                >
                  {currentCompany.sector}
                </span>
                {currentCompany.cultureTier === 'heaven' && (
                  <span
                    className="pill"
                    style={{
                      background: 'linear-gradient(135deg, #2EC4B6 0%, #FFC145 100%)',
                      color: '#2B2D42',
                      fontSize: '0.72rem',
                      boxShadow: '0 2px 10px rgba(46, 196, 182, 0.35)',
                    }}
                  >
                    HEAVEN CULTURE — Supportive Team!
                  </span>
                )}
                {currentCompany.cultureTier === 'hell' && (
                  <span
                    className="pill"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B6B 0%, #DC4B4B 100%)',
                      color: '#FFFFFF',
                      fontSize: '0.72rem',
                      boxShadow: '0 2px 10px rgba(255, 107, 107, 0.4)',
                    }}
                  >
                    HELL CULTURE — Toxic Nightmare!
                  </span>
                )}
              </div>
              {isRepeatCompany && repeatCompanyNote && (
                <div style={{ marginTop: '0.45rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                  <span
                    className="pill"
                    style={{
                      backgroundColor: '#FFF8E1',
                      color: '#D97706',
                      border: '1px solid rgba(255, 193, 69, 0.5)',
                      fontSize: '0.74rem',
                    }}
                  >
                    {repeatCompanyNote}
                  </span>
                  {currentCompanyPastFailures > 0 && (
                    <span style={{ fontSize: '0.76rem', color: '#DC4B4B', fontWeight: 700 }}>
                      Past failures at this company: {currentCompanyPastFailures}×
                    </span>
                  )}
                </div>
              )}
            </div>

            <div
              className="card"
              style={{
                padding: '0.85rem 0.95rem',
                fontSize: '0.94rem',
                lineHeight: 1.45,
                color: '#2B2D42',
                fontWeight: 600,
              }}
            >
              {morningSummary}
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}
              onClick={beginNewDay}
            >
              Clock In (9:00 AM)
            </button>
          </div>
        </div>
      )}

      {/* Conversation Modal (!! Senior Event) */}
      {phase === 'playing' && isDialogueOpen && currentNode && currentScenario && (
        <DialogueBox
          scenarioTitle={currentScenario.title}
          node={currentNode}
          phaseBanner={
            dayPhase === 'onboarding'
              ? 'DAY 1 • DEPT INTRODUCTION'
              : dayPhase === 'five_pm_twist'
              ? `${shiftTimeLabel} • LEAVING-TIME TWIST!`
              : undefined
          }
          lastHistory={history[history.length - 1]}
          onSelectChoice={selectChoice}
          onClose={dayPhase === 'workday' ? closeDialogue : undefined}
          onTypingChange={setIsTyping}
        />
      )}

      {/* Daily Desk Task List Modal (Challenge) */}
      {phase === 'playing' && isTasksOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsTasksOpen(false);
          }}
        >
          <div
            className="modal-sheet"
            style={{
              padding: '1.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              backgroundColor: '#FFF7EC',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid rgba(43, 45, 66, 0.1)',
              }}
            >
              <div>
                <h2
                  className="font-heading"
                  style={{ margin: 0, fontSize: '1.1rem', color: '#2B2D42' }}
                >
                  Daily Desk Task List
                </h2>
                <div style={{ fontSize: '0.84rem', color: '#8D99AE', fontWeight: 600 }}>
                  Tasks Done: {totalTasksCompleted} • Senior events trigger randomly
                </div>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-coral"
                onClick={() => setIsTasksOpen(false)}
                aria-label="Close tasks"
              >
                Close
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {NORMAL_TASKS.map((task) => {
                const isDone = completedTaskIds.includes(task.id);
                return (
                  <button
                    key={task.id}
                    type="button"
                    className="choice-btn"
                    style={{
                      backgroundColor: isDone ? '#E6F9F7' : '#FFFFFF',
                      borderColor: isDone ? '#2EC4B6' : 'rgba(43, 45, 66, 0.1)',
                      alignItems: 'center',
                    }}
                    onClick={() => {
                      doNormalTask(task);
                      setIsTasksOpen(false);
                    }}
                  >
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '999px',
                        backgroundColor: isDone ? '#2EC4B6' : '#F3E9DC',
                        color: isDone ? '#FFFFFF' : '#8D99AE',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isDone ? (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        <span style={{ width: '6px', height: '6px', borderRadius: '999px', backgroundColor: '#8D99AE' }} />
                      )}
                    </span>
                    <span style={{ fontSize: '0.92rem', color: '#2B2D42' }}>
                      {task.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Promotion Factors / Skill Modal */}
      {phase === 'playing' && isSkillOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsSkillOpen(false);
          }}
        >
          <div
            className="modal-sheet"
            style={{
              padding: '1.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              backgroundColor: '#FFF7EC',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid rgba(43, 45, 66, 0.1)',
              }}
            >
              <h2
                className="font-heading"
                style={{ margin: 0, fontSize: '1.1rem', color: '#2B2D42' }}
              >
                Promotion Factors
              </h2>
              <button
                type="button"
                className="btn btn-sm btn-coral"
                onClick={() => setIsSkillOpen(false)}
                aria-label="Close skill modal"
              >
                Close
              </button>
            </div>

            <div className="card" style={{ padding: '0.85rem' }}>
              <div className="font-heading" style={{ fontSize: '0.78rem', color: '#8D99AE' }}>
                {currentRank.title} → {nextRank ? nextRank.title : 'Max Rank'}
              </div>
              <div
                className="font-heading"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#1E9E92',
                  marginTop: '0.2rem',
                }}
              >
                Promotion Chance: {promotionChance}%
              </div>
              <div style={{ fontSize: '0.82rem', color: '#8D99AE', fontWeight: 600, marginTop: '0.2rem' }}>
                Base: 0% + Promotion Luck (+{luckBonus}%) + Office Diary (+{almanacBonus}%) + Politics &amp; Boss Favor Bonus (+{statBonus}%).
              </div>
            </div>

            {/* Interactive Wallet Upgrades & Almanac Bonus */}
            <div
              className="card"
              style={{
                padding: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <div>
                  <span className="font-heading" style={{ fontSize: '0.82rem', color: '#2B2D42', display: 'block' }}>
                    Wallet Upgrades
                  </span>
                  <span style={{ fontSize: '0.72rem', color: '#8D99AE', fontWeight: 600 }}>
                    Wallet &amp; upgrades carry forward across companies
                  </span>
                </div>
                <span className="pill" style={{ backgroundColor: '#E6F9F7', color: '#1E9E92' }}>
                  ৳{stats.walletBdt.toLocaleString()}
                </span>
              </div>

              <div
                className="card-inset"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.7rem',
                }}
              >
                <div>
                  <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                    Work Speed ({workSpeed} / 10 pts/sec)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5B6CFF', fontWeight: 700 }}>
                    {isMaxWorkSpeed ? 'Max speed reached!' : 'Finish Light/Medium/Heavy tasks faster'}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  disabled={isMaxWorkSpeed || stats.walletBdt < workSpeedCost}
                  onClick={buyWorkSpeedUpgrade}
                >
                  {isMaxWorkSpeed ? 'MAXED' : `UPGRADE +1 pt/s (৳${workSpeedCost.toLocaleString()})`}
                </button>
              </div>

              <div
                className="card-inset"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.7rem',
                }}
              >
                <div>
                  <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                    Task Queue ({maxQueueSize} / 15 slots)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5B6CFF', fontWeight: 700 }}>
                    {isMaxQueueSize
                      ? 'Max task queue reached!'
                      : `Newest task runs first (${taskQueue.length}/${maxQueueSize})`}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  disabled={isMaxQueueSize || stats.walletBdt < queueUpgradeCost}
                  onClick={buyQueueUpgrade}
                >
                  {isMaxQueueSize ? 'MAXED' : `+1 Slot (৳${queueUpgradeCost.toLocaleString()})`}
                </button>
              </div>

              <div
                className="card-inset"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.7rem',
                }}
              >
                <div>
                  <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                    Auto Health Regen (Lv.{regenLevel})
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#FF6B6B', fontWeight: 700 }}>
                    +{regenPerTick} HP / 4s
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-mint"
                  disabled={stats.walletBdt < regenCost}
                  onClick={buyRegenUpgrade}
                >
                  ৳{regenCost.toLocaleString()}
                </button>
              </div>

              <div
                className="card-inset"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.7rem',
                }}
              >
                <div>
                  <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                    Promotion Luck (Lv.{luckLevel})
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5B6CFF', fontWeight: 700 }}>
                    +{luckBonus}% (Base 0%)
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-sunny"
                  disabled={stats.walletBdt < luckCost}
                  onClick={buyLuckUpgrade}
                >
                  +5% (৳{luckCost.toLocaleString()})
                </button>
              </div>

              <div
                className="card-inset"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.7rem',
                }}
              >
                <div>
                  <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                    Office Diary: {unlockedEndings.length}/{allEndings.length} (+{almanacBonus}% Promo)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5B6CFF', fontWeight: 700 }}>
                    +2% promotion chance per unlocked ending
                  </div>
                </div>
                <span
                  className="pill"
                  style={{
                    backgroundColor: '#EEF0FF',
                    color: '#5B6CFF',
                    fontSize: '0.68rem',
                    whiteSpace: 'nowrap',
                  }}
                >
                  PASSIVE
                </span>
              </div>
            </div>

            {/* Progress Rows */}
            <div className="card" style={{ padding: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {[
                { label: 'Sanity (Health)', val: stats.sanity, color: '#2EC4B6' },
                { label: 'Office Politics', val: stats.politics, color: '#B8B5FF' },
                { label: 'Boss Favor', val: stats.bossFavor, color: '#5B6CFF' },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.25rem',
                    }}
                  >
                    <span className="font-heading" style={{ fontSize: '0.78rem', color: '#2B2D42' }}>
                      {item.label}
                    </span>
                    <span className="font-heading" style={{ fontSize: '0.78rem', color: '#8D99AE' }}>
                      {item.val}/100
                    </span>
                  </div>
                  <div
                    style={{
                      height: '10px',
                      backgroundColor: '#F3E9DC',
                      borderRadius: '999px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${item.val}%`,
                        backgroundColor: item.color,
                        borderRadius: '999px',
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {canAttemptPromotion && nextRank && (
              <button
                type="button"
                className="btn btn-mint"
                onClick={() => {
                  attemptPromotion();
                  setIsSkillOpen(false);
                }}
              >
                Attempt Promotion ({promotionChance}%)
              </button>
            )}

            <div
              style={{
                paddingTop: '0.45rem',
                borderTop: '1px solid rgba(43, 45, 66, 0.08)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.45rem',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                style={{
                  backgroundColor: '#EEF0FF',
                  color: '#3F4BD8',
                }}
                onClick={() => {
                  setIsSkillOpen(false);
                  openTutorial();
                }}
              >
                Tutorial
              </button>
              <button
                type="button"
                className={`btn btn-sm ${tutorialEnabled ? 'btn-mint' : 'btn-ghost'}`}
                onClick={toggleTutorialEnabled}
              >
                Auto-Show: {tutorialEnabled ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-coral"
                onClick={handleResetProgress}
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'ending' && activeEnding && (
        <EndingModal
          ending={activeEnding}
          day={day}
          currentRank={currentRank}
          walletBdt={stats.walletBdt}
          unlockedCount={unlockedEndings.length}
          totalEndings={allEndings.length}
          triggerCount={endingTriggerCounts[activeEnding.id] ?? 1}
          onPlayAgain={restartGame}
          onOpenAlmanac={() => setIsAlmanacOpen(true)}
          onGoTitle={goToTitle}
        />
      )}

      {isAlmanacOpen && (
        <AlmanacModal
          allEndings={allEndings}
          unlockedEndings={unlockedEndings}
          endingTriggerCounts={endingTriggerCounts}
          onClose={() => setIsAlmanacOpen(false)}
        />
      )}

      {isTutorialOpen && (
        <TutorialModal
          tutorialEnabled={tutorialEnabled}
          milestone={activeTutorialMilestone}
          onClose={() => closeTutorial(true)}
          onToggleTutorialEnabled={toggleTutorialEnabled}
          onOpenFullGuide={openFullTutorialGuide}
        />
      )}

      {/* Promotion Cutscene Overlay */}
      {promotionSequence.phase !== 'idle' && (
        <div
          className={`promo-cutscene-overlay ${
            promotionSequence.phase === 'flashing'
              ? 'promo-flash-overlay'
              : promotionSequence.phase === 'blackout'
              ? 'promo-blackout-overlay'
              : ''
          }`}
          style={
            promotionSequence.phase === 'promoted' ||
            promotionSequence.phase === 'not_promoted' ||
            promotionSequence.phase === 'fired'
              ? { backgroundColor: 'rgba(27, 29, 46, 0.92)', backdropFilter: 'blur(6px)' }
              : undefined
          }
          role="dialog"
          aria-modal="true"
        >
          {promotionSequence.phase === 'promoted' && (
            <>
              {Array.from({ length: 18 }).map((_, idx) => (
                <span
                  key={idx}
                  className="confetti-piece"
                  style={{
                    left: `${(idx * 5.7) % 100}%`,
                    backgroundColor: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
                    animationDelay: `${(idx % 6) * 0.28}s`,
                    animationDuration: `${2.1 + (idx % 4) * 0.35}s`,
                  }}
                />
              ))}
              <div
                className="card"
                style={{
                  width: '100%',
                  maxWidth: '360px',
                  padding: '1.35rem 1.1rem',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <span
                  className="pill"
                  style={{
                    alignSelf: 'center',
                    backgroundColor:
                      promotionSequence.newRankTitle === 'Chairman'
                        ? '#FFF8E1'
                        : '#E6F9F7',
                    color:
                      promotionSequence.newRankTitle === 'Chairman'
                        ? '#D97706'
                        : '#1E9E92',
                  }}
                >
                  {promotionSequence.newRankTitle === 'Chairman'
                    ? '👑 Crowned Chairman!'
                    : 'Appraisal Passed'}
                </span>
                <h2
                  className="font-heading"
                  style={{
                    margin: 0,
                    fontSize: '1.45rem',
                    lineHeight: 1.2,
                    color:
                      promotionSequence.newRankTitle === 'Chairman'
                        ? '#D97706'
                        : '#1E9E92',
                  }}
                >
                  {promotionSequence.newRankTitle === 'Chairman'
                    ? 'You Beat the Corporate Ladder!'
                    : 'You Are Promoted!'}
                </h2>
                <div className="card-inset" style={{ padding: '0.85rem' }}>
                  <div
                    className="font-heading"
                    style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2B2D42' }}
                  >
                    {promotionSequence.newRankTitle}
                  </div>
                  {promotionSequence.newSalaryBdt !== undefined && (
                    <div
                      className="font-heading"
                      style={{
                        fontSize: '0.92rem',
                        color: '#5B6CFF',
                        marginTop: '0.25rem',
                      }}
                    >
                      Salary: ৳{promotionSequence.newSalaryBdt.toLocaleString()}/mo
                    </div>
                  )}
                  {promotionSequence.promotionBonusBdt !== undefined &&
                    promotionSequence.promotionBonusBdt > 0 && (
                      <div
                        className="pill"
                        style={{
                          marginTop: '0.5rem',
                          backgroundColor: '#FFF8E1',
                          color: '#D97706',
                          border: '1px solid rgba(255, 193, 69, 0.55)',
                          fontSize: '0.84rem',
                          padding: '0.28rem 0.75rem',
                          display: 'inline-flex',
                        }}
                      >
                        Promotion Bonus: +৳{promotionSequence.promotionBonusBdt.toLocaleString()}
                      </div>
                    )}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-mint"
                    style={{ flex: 1 }}
                    onClick={dismissPromotionSequence}
                  >
                    Continue
                  </button>
                  {promotionSequence.newRankTitle === 'Chairman' && (
                    <button
                      type="button"
                      className="btn btn-sunny"
                      style={{ flex: 1 }}
                      onClick={() => {
                        dismissPromotionSequence();
                        restartGame();
                      }}
                    >
                      New Career
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {promotionSequence.phase === 'not_promoted' && (
            <div
              className="card"
              style={{
                width: '100%',
                maxWidth: '360px',
                padding: '1.35rem 1.1rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <span
                className="pill"
                style={{
                  alignSelf: 'center',
                  backgroundColor: '#FFF8E1',
                  color: '#D97706',
                }}
              >
                Appraisal Failed
              </span>
              <h2
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: '1.4rem',
                  lineHeight: 1.2,
                  color: '#D97706',
                }}
              >
                Not Promoted
              </h2>
              <div
                className="card-inset"
                style={{
                  padding: '0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                  alignItems: 'center',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.94rem', color: '#8D99AE', fontWeight: 600 }}>
                  Better luck next appraisal.
                </p>
                {promotionSequence.resistedNotice && (
                  <span
                    className="pill"
                    style={{
                      backgroundColor: '#E6F9F7',
                      color: '#0F766E',
                      border: '1px solid rgba(46, 196, 182, 0.35)',
                      fontSize: '0.78rem',
                      padding: '0.24rem 0.7rem',
                    }}
                  >
                    {promotionSequence.resistedNotice}
                  </span>
                )}
              </div>
              <button
                type="button"
                className="btn btn-sunny"
                onClick={dismissPromotionSequence}
              >
                Continue
              </button>
            </div>
          )}

          {promotionSequence.phase === 'fired' && (
            <div
              className="card"
              style={{
                width: '100%',
                maxWidth: '360px',
                padding: '1.35rem 1.1rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                backgroundColor: '#FFF7EC',
              }}
            >
              <div
                className="stamp-slam font-heading"
                style={{
                  alignSelf: 'center',
                  border: '4px solid #FF6B6B',
                  borderRadius: '12px',
                  backgroundColor: '#FFF0F0',
                  color: '#FF6B6B',
                  padding: '0.4rem 1rem',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  boxShadow: '0 4px 12px rgba(255, 107, 107, 0.25)',
                }}
              >
                FIRED!
              </div>
              <div
                className="card-inset"
                style={{ padding: '0.8rem', backgroundColor: '#FFF0F0' }}
              >
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#B91C1C', fontWeight: 700 }}>
                  {promotionSequence.firedReason ??
                    'HR has deactivated your biometric badge.'}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-coral"
                onClick={dismissPromotionSequence}
              >
                Continue
              </button>
            </div>
          )}
        </div>
      )}

      {/* In-app Reset Progress Confirmation Sheet */}
      {isResetConfirmOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-confirm-title"
          style={{ zIndex: 75 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsResetConfirmOpen(false);
          }}
        >
          <div
            className="modal-sheet"
            style={{
              padding: '1.25rem 1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              backgroundColor: '#FFF7EC',
              textAlign: 'center',
            }}
          >
            <span
              className="pill"
              style={{
                alignSelf: 'center',
                backgroundColor: '#FFF0F0',
                color: '#DC4B4B',
                fontSize: '0.72rem',
              }}
            >
              Danger Zone
            </span>
            <h2
              id="reset-confirm-title"
              className="font-heading"
              style={{ margin: 0, fontSize: '1.2rem', color: '#2B2D42' }}
            >
              Reset All Progress?
            </h2>
            <div
              className="card-inset"
              style={{
                padding: '0.75rem 0.9rem',
                fontSize: '0.86rem',
                color: '#4A4E69',
                lineHeight: 1.45,
                textAlign: 'left',
              }}
            >
              This permanently clears your local save on this device:
              <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                <li>Wallet balance &amp; Skill upgrades</li>
                <li>Current rank, day &amp; company history</li>
                <li>Office Diary ({unlockedEndings.length}/{allEndings.length}) &amp; Resistance Log</li>
              </ul>
            </div>
            <div style={{ display: 'flex', gap: '0.55rem' }}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ flex: 1 }}
                onClick={() => setIsResetConfirmOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-coral"
                style={{ flex: 1 }}
                onClick={confirmResetProgress}
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}

      {/* N-1 GitHub Releases Update Modal (title screen only so mid-game play is never interrupted) */}
      {isUpdateModalVisible && updateCheck?.release && (
        <UpdateModal
          required={isUpdateRequired}
          currentVersion={updateCheck.currentVersion}
          release={updateCheck.release}
          isChecking={isCheckingUpdate}
          onLater={() => setUpdateDismissed(true)}
          onSkipVersion={() => {
            if (updateCheck.release) {
              setSkippedVersion(updateCheck.release.version);
            }
            setUpdateDismissed(true);
          }}
          onRetryCheck={() => {
            void runUpdateCheck(true);
          }}
        />
      )}
    </div>
  );
}

export default App;
