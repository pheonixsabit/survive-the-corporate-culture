import type {
  CompanyProfile,
  DialogueNode,
  Ending,
  NormalTask,
  Rank,
  Scenario,
} from '../types/game';
import type { DialogueNodeTranslation, Language } from './types';
import { UI_STRINGS } from './ui';
import {
  EASTER_EGG_SCENARIO_TRANSLATIONS,
  NORMAL_TASK_TRANSLATIONS,
  RANK_TITLES,
} from './data/ranksAndTasks';
import { ENDING_TRANSLATIONS } from './data/endings';
import {
  COMPANY_TRANSLATIONS,
  INTERVIEW_NODE_TRANSLATIONS,
} from './data/companiesAndInterviews';
import { DAY1_INTRO_TRANSLATIONS } from './data/introEvents';
import { SCENARIO_TRANSLATIONS } from './data/scenarios';

function applyNodeTranslation(
  node: DialogueNode,
  tr: DialogueNodeTranslation | undefined
): DialogueNode {
  if (!tr) return node;
  return {
    ...node,
    speakerName: tr.speakerName ?? node.speakerName,
    speakerRole: tr.speakerRole ?? node.speakerRole,
    text: tr.text,
    choices: node.choices.map((choice) => {
      const cTr = tr.choices?.[choice.id];
      if (!cTr) return choice;
      return {
        ...choice,
        label: cTr.label,
        hint: cTr.hint ?? choice.hint,
        replyText: cTr.replyText ?? choice.replyText,
      };
    }),
  };
}

export function localizeRank(rank: Rank, lang: Language): Rank {
  if (lang === 'en') return rank;
  const title = RANK_TITLES[lang][rank.index];
  return title ? { ...rank, title } : rank;
}

export function localizeRankTitle(
  rankTitle: string | undefined,
  ranks: Rank[],
  lang: Language
): string | undefined {
  if (!rankTitle || lang === 'en') return rankTitle;
  const found = ranks.find((r) => r.title === rankTitle);
  if (!found) return rankTitle;
  return RANK_TITLES[lang][found.index] ?? rankTitle;
}

export function localizeTask(task: NormalTask, lang: Language): NormalTask {
  if (lang === 'en') return task;
  const tr = NORMAL_TASK_TRANSLATIONS[lang][task.id];
  if (!tr) return task;
  return {
    ...task,
    title: tr.title,
    description: tr.description,
  };
}

export function localizeEnding(ending: Ending, lang: Language): Ending {
  if (lang === 'en') return ending;
  const tr = ENDING_TRANSLATIONS[lang][ending.id];
  if (!tr) return ending;
  return {
    ...ending,
    title: tr.title,
    subtitle: tr.subtitle,
    description: tr.description,
    survivalTip: tr.survivalTip,
    facedCharacter: tr.facedCharacter ?? ending.facedCharacter,
    easterEggHint: tr.easterEggHint ?? ending.easterEggHint,
  };
}

export function localizeCompany(
  company: CompanyProfile,
  lang: Language
): CompanyProfile {
  if (lang === 'en') return company;
  const tr = COMPANY_TRANSLATIONS[lang][company.id];
  if (!tr) return company;
  return {
    ...company,
    name: tr.name ?? company.name,
    location: tr.location,
    department: tr.department,
    tagline: tr.tagline,
    introNodes: company.introNodes.map((node) =>
      applyNodeTranslation(node, tr.introNodes?.[node.id])
    ),
  };
}

export function localizeInterviewNode(
  node: DialogueNode,
  lang: Language
): DialogueNode {
  if (lang === 'en') return node;
  const tr = INTERVIEW_NODE_TRANSLATIONS[lang][node.id];
  return applyNodeTranslation(node, tr);
}

export function localizeScenario(
  scenario: Scenario,
  lang: Language,
  company?: CompanyProfile
): Scenario {
  if (lang === 'en') return scenario;

  // 1. Dynamic Day 1 Intro scenarios: id format `intro_${company.id}_${first.id}_${second.id}`
  if (scenario.id.startsWith('intro_') && company) {
    const localizedCo = localizeCompany(company, lang);
    const matches = scenario.id.match(/d1_intro_\d+/g);
    if (matches && matches.length > 0) {
      const firstId = matches[0];
      const secondId = matches[1] ?? matches[0];
      const mapByNode: Record<string, string> = {
        intro_1: firstId,
        intro_2: secondId,
      };
      const sectorName = UI_STRINGS[lang].sectors[company.sector] ?? company.sector;
      const newNodes: Record<string, DialogueNode> = {};
      for (const [nodeKey, node] of Object.entries(scenario.nodes)) {
        const tplId = mapByNode[nodeKey];
        const tr = tplId ? DAY1_INTRO_TRANSLATIONS[lang][tplId] : undefined;
        if (!tr) {
          newNodes[nodeKey] = node;
          continue;
        }
        newNodes[nodeKey] = {
          ...node,
          speakerName: tr.speakerName ?? node.speakerName,
          speakerRole: tr.speakerRole ?? node.speakerRole,
          text: tr.buildText({
            name: localizedCo.name,
            location: localizedCo.location,
            department: localizedCo.department,
            sector: sectorName,
            cultureTier: company.cultureTier,
          }),
          choices: node.choices.map((choice) => {
            // choice.id format: `${template.id}_${nodeId}_c${idx + 1}_${c.id}`
            const prefixMatch = choice.id.match(/^d1_intro_\d+_intro_[12]_c\d+_(.+)$/);
            const rawChoiceId = prefixMatch ? prefixMatch[1] : choice.id;
            const cTr = tr.choices[rawChoiceId] ?? tr.choices[choice.id];
            if (!cTr) return choice;
            return {
              ...choice,
              label: cTr.label,
              hint: cTr.hint ?? choice.hint,
              replyText: cTr.replyText ?? choice.replyText,
            };
          }),
        };
      }
      return {
        ...scenario,
        title: `${localizedCo.name} — ${UI_STRINGS[lang].hud.day1Intro}`,
        nodes: newNodes,
      };
    }

    // Fallback: company-specific static introNodes
    const coTr = COMPANY_TRANSLATIONS[lang][company.id];
    if (coTr?.introNodes) {
      const newNodes: Record<string, DialogueNode> = {};
      for (const [nodeKey, node] of Object.entries(scenario.nodes)) {
        newNodes[nodeKey] = applyNodeTranslation(node, coTr.introNodes[nodeKey]);
      }
      return {
        ...scenario,
        title: `${localizedCo.name} — ${UI_STRINGS[lang].hud.day1Intro}`,
        nodes: newNodes,
      };
    }
  }

  // 2. Easter egg scenarios
  const eeTr = EASTER_EGG_SCENARIO_TRANSLATIONS[lang][scenario.id];
  if (eeTr) {
    const newNodes: Record<string, DialogueNode> = {};
    for (const [nodeKey, node] of Object.entries(scenario.nodes)) {
      newNodes[nodeKey] = applyNodeTranslation(node, eeTr.nodes[nodeKey]);
    }
    return {
      ...scenario,
      title: eeTr.title,
      nodes: newNodes,
    };
  }

  // 3. Regular office scenarios
  const scTr = SCENARIO_TRANSLATIONS[lang][scenario.id];
  if (scTr) {
    const newNodes: Record<string, DialogueNode> = {};
    for (const [nodeKey, node] of Object.entries(scenario.nodes)) {
      newNodes[nodeKey] = applyNodeTranslation(node, scTr.nodes[nodeKey]);
    }
    return {
      ...scenario,
      title: scTr.title,
      nodes: newNodes,
    };
  }

  return scenario;
}
