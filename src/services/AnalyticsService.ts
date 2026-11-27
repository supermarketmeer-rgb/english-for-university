import { ModuleId } from '../types/academy';

/**
 * Developer Analytics Architecture (Disabled by Default).
 *
 * Notice:
 * - Zero external telemetry transmission in the GitHub Pages release.
 * - Never collects student nicknames, writing drafts, or private records.
 * - Never claims global student counts from local browser storage.
 * - Ready for optional privacy-conscious aggregate analytics in future cloud releases.
 */

export type AnalyticsEventName =
  | 'app_visit'
  | 'learning_session_start'
  | 'course_start'
  | 'lesson_completed'
  | 'assessment_completed'
  | 'module_opened'
  | 'learning_progress_milestone';

export interface AnalyticsEventPayload {
  event: AnalyticsEventName;
  timestamp: string;
  moduleId?: ModuleId;
  cefrLevel?: string;
  anonymousSessionOnly: true;
}

class DeveloperAnalyticsService {
  private readonly enabled = false; // Explicitly disabled by default
  private readonly eventBuffer: AnalyticsEventPayload[] = [];

  isEnabled(): boolean {
    return this.enabled;
  }

  trackEvent(
    event: AnalyticsEventName,
    metadata?: { moduleId?: ModuleId; cefrLevel?: string }
  ): void {
    if (!this.enabled) {
      return;
    }

    this.eventBuffer.push({
      event,
      timestamp: new Date().toISOString(),
      moduleId: metadata?.moduleId,
      cefrLevel: metadata?.cefrLevel,
      anonymousSessionOnly: true,
    });
  }

  getEventDefinitions(): AnalyticsEventName[] {
    return [
      'app_visit',
      'learning_session_start',
      'course_start',
      'lesson_completed',
      'assessment_completed',
      'module_opened',
      'learning_progress_milestone',
    ];
  }
}

export const AnalyticsService = new DeveloperAnalyticsService();
