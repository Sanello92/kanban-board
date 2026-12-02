import type { NewTask, Priority } from './types';

export const TITLE_MAX_LENGTH = 80;
export const DESCRIPTION_MAX_LENGTH = 300;

export interface TaskErrors {
  title?: string;
  description?: string;
}

/** Validates the new-task form and returns a trimmed value when everything is correct. */
export function validateTask(title: string, description: string, priority: Priority): { value?: NewTask; errors: TaskErrors } {
  const errors: TaskErrors = {};
  const cleanTitle = title.trim();
  const cleanDescription = description.trim();

  if (cleanTitle === '') errors.title = 'Enter a title';
  else if (cleanTitle.length > TITLE_MAX_LENGTH) errors.title = `Max ${TITLE_MAX_LENGTH} characters`;

  if (cleanDescription.length > DESCRIPTION_MAX_LENGTH) errors.description = `Max ${DESCRIPTION_MAX_LENGTH} characters`;

  return Object.keys(errors).length > 0
    ? { errors }
    : { value: { title: cleanTitle, description: cleanDescription, priority }, errors };
}
