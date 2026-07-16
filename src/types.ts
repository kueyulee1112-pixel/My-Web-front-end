/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  altText: string;
  year: string;
  client: string;
  description: string;
  details: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Discipline {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills?: string[];
  colSpanDesktop?: number; // for bento layout columns
}
