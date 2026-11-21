import { projects, projectsByHandle } from '@/data/projects';
import type { Project } from '@/types/commerce';
import type { ContentService } from '../contracts';

const delay = <T>(value: T): Promise<T> => Promise.resolve(value);

export class MockContentService implements ContentService {
  getProjects(): Promise<Project[]> {
    return delay(projects);
  }

  getProject(handle: string): Promise<Project | null> {
    return delay(projectsByHandle.get(handle) ?? null);
  }
}
