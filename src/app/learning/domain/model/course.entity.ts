import { Category } from './category.entity';
import { BaseEntity } from '../../../shared/infrastructure/base-entity';

export class Course implements BaseEntity {
  private _id: number;
  private _title: string;
  private _description: string;
  private _categoryId: number;
  private _category: Category | null;

  /**
   * Creates a new instance of the Course class.
   *
   * @param course - An object containing optional properties to initialize the course.
   * @param course.id - The unique identifier for the course.
   * @param course.title - The title of the course.
   * @param course.description - The description of the course.
   * @param course.categoryId - The identifier of the category associated with the course.
   * @param course.category - (Optional) The category associated with the course.
   */
  constructor(course: {
    id: number;
    title: string;
    description: string;
    categoryId: number;
    category?: Category | null;
  }) {
    this._id = course.id;
    this._title = course.title;
    this._description = course.description;
    this._categoryId = course.categoryId;
    this._category = course.category ?? null;
  }

  get id(): number {
    return this._id;
  }
  set id(value: number) {
    this._id = value;
  }
  get title(): string {
    return this._title;
  }
  set title(value: string) {
    this._title = value;
  }
  get description(): string {
    return this._description;
  }
  set description(value: string) {
    this._description = value;
  }
  get categoryId(): number {
    return this._categoryId;
  }
  set categoryId(value: number) {
    this._categoryId = value;
  }
  /**
   * The category associated with the course.
   * @remarks
   * This is an object reference to the {@link Category} entity. It may be null if not set.
   */
  get category(): Category | null {
    return this._category;
  }

  /**
   * Sets the category associated with the course.
   *
   * @param value - The {@link Category} to associate with the course.
   */
  set category(value: Category | null) {
    this._category = value;
  }
}
