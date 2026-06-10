import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface CoursesResponse extends BaseResponse {
  /**
   * Array of course resources included in the response.
   */
  courses: CourseResource[];
}

/**
 * Represents a single course resource returned from the API.
 *
 * @remarks
 * This interface extends {@link BaseResource} and includes the core properties of a course.
 *
 * @property id - Unique identifier for the course.
 * @property title - Title of the course.
 * @property description - Description of the course.
 */
export interface CourseResource extends BaseResource {
  /**
   * Unique identifier for the course.
   */
  id: number;
  /**
   * Title of the course.
   */
  title: string;
  /**
   * Description of the course.
   */
  description: string;

  /**
   * Identifier for the category this course belongs to.
   */
  categoryId: number;
}
