/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PhotoItem {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  isUserUploaded: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  award: string;
  description: string;
  time: string;
  song?: string;
}
