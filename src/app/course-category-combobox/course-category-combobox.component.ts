import {Component, contentChild, contentChildren, effect, ElementRef, input, model} from '@angular/core';
import {CourseCategory} from "../models/course-category.model";

@Component({
  selector: 'course-category-combobox',
  standalone: true,
  imports: [],
  templateUrl: './course-category-combobox.component.html',
  styleUrl: './course-category-combobox.component.scss'
})
export class CourseCategoryComboboxComponent {

  label = input.required<string>(); //comes from the parent -edit course-  component to display the label for the combobox

  value = model.required<CourseCategory>(); // two-way binding signal for the selected value

  title =  contentChild<ElementRef>("title"); // signal for the title content child

  // in case we use multiple titles
  // titles =  contentChildren<ElementRef>("title"); // signal for the title content child

  constructor() {
    effect(() => {
      console.log(`CourseCategoryComboboxComponent title contentChild:`, this.title())
      });
  }

  onCategoryChange(category: string) {
    this.value.set(category as CourseCategory);
  }

}
