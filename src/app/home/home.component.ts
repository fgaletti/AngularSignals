import {afterNextRender, Component, computed, effect, ElementRef, inject, Injector, OnInit, signal, viewChild} from '@angular/core';
import {CoursesService} from "../services/courses.service";
import {Course, sortCoursesBySeqNo} from "../models/course.model";
import {MatTab, MatTabGroup} from "@angular/material/tabs";
import {MatTooltip} from "@angular/material/tooltip";
import {CoursesCardListComponent} from "../courses-card-list/courses-card-list.component";
import {MatDialog} from "@angular/material/dialog";
import {MessagesService} from "../messages/messages.service";
import {catchError, from, throwError} from "rxjs";
import {toObservable, toSignal, outputToObservable, outputFromObservable} from "@angular/core/rxjs-interop";
import { CoursesServiceWithFetch } from '../services/courses-fetch.service';
import { openEditCourseDialog } from '../edit-course-dialog/edit-course-dialog.component';
import { LoadingService } from '../loading/loading.service';

@Component({
    selector: 'home',
    imports: [
        MatTabGroup,
        MatTab,
        MatTooltip,
        CoursesCardListComponent
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

    #courses =  signal<Course[]>([]);
    //coursesService = inject(CoursesServiceWithFetch);
    coursesService = inject(CoursesService);

  //    loadingService = inject(LoadingService);
    messagesService = inject(MessagesService);
    
    //testing random array/sorting
    primes: number[] = [2, 3, 5, 7, 11];
    primes2 : number[] = this.primes.sort((a, b) => b - a);

    stringArray: string[] = ['banana', 'apple', 'orange'];
    //stringArray2: string[] = this.stringArray.sort(this.compareStrings.bind(this));
    stringArray3: string[] = this.stringArray.sort(compareStrings2);
    /// **** end random array/sorting
  


// beginer- computed variable
    beginnerCourses = computed(() => {
        const courses = this.#courses();
        return courses.filter(courses => 
            courses.category === 'BEGINNER'
        )
    })

    advancedCourses = computed(() => {
        const courses = this.#courses();
        return courses.filter(courses => 
            courses.category === 'ADVANCED'
        )
    })

    // this is a signal template query -> #beginnerList (example of signal template query)
    beginnerList = viewChild<CoursesCardListComponent>('beginnerList');
    
    beginnerList2 = viewChild('beginnerList', {
        read: MatTooltip, //  ElementRef,
    }
    );


    constructor() {

        effect(() => {
            console.log(`Beginner lists viewchild Component:`, this.beginnerList());
            console.log(`Beginner lists viewchild Element:`, this.beginnerList2());

        })

        effect(() =>{
            console.log(`Beginner courses`, this.beginnerCourses());
            console.log(`Advanced courses`, this.advancedCourses());
        })

            this.loadCourses()
            .then(() => console.log("Courses loaded successfully.", this.#courses()));


            //Another option to load courses
            // afterNextRender(() => {
            //          this.loadCourses()
            // .then(() => console.log("Courses loaded successfully.", this.courses()));
            // })
    }

    ngOnInit(): void {
        // this.loadCourses()
        //     .then(() => console.log("Courses loaded successfully.", this.courses()));
    }

    async loadCourses() {
        try {
            //another method for loading courses
            // this.coursesService.loadAllCourses()
            // .then(courses => this.#courses.set(courses))
            // .catch(error => {
            //     alert("Failed to load courses.");
            //     console.error(error);
            // });
            // replaced in  iterceptor this.loadingService.loadingOn();
            const courses = await this.coursesService.loadAllCourses();
            this.#courses.set(courses.sort(sortCoursesBySeqNo));
        } catch (error) {
           // debugger;
           //alert("Failed to load courses.");
           // console.error(error);
           
            this.messagesService.showMessage(`Error loading courses!`, "error");
        }     
        finally {
            //this.loadingService.loadingOff();
        }
    }

        compareStrings2(a: string, b: string) {
        return a.localeCompare(b);
    }  

    onCourseUpdated(updatedCourse: Course){
        const courses = this.#courses();
        const newCourses = courses.map( course =>
            (course.id === updatedCourse.id ? updatedCourse : course)
        )

        this.#courses.set(newCourses);
    }
    async onCourseDeleted(courseId: string){
        try {

            await this.coursesService.deleteCourse(courseId);
            const courses = this.#courses();
            const newCourses = courses.filter(course => course.id !== courseId);
            this.#courses.set(newCourses);
        }
        catch (err) {
            console.error(err);
            
        }
    }

    dialog = inject(MatDialog);

    async onAddCourse() {
        const newCourse = await openEditCourseDialog (
            this.dialog, 
            {
                mode: "create",
                title : "Create New Course"
            }
        );

        if (!newCourse) {
            return; // use pressed cancel
        }

        const newCourses = [
            ...this.#courses(),
            newCourse
        ];

        this.#courses.set(newCourses);

        // const course = {} as Course;
        //   const newCourse = await openEditCourseDialog (
        //             this.dialog, 
        //             {
        //                 mode: "create",
        //                 title : "Create New Course",
        //                 course
        //             }
        //         )
        }
}

export function compareStrings(a: string, b: string) {
        return a.localeCompare(b);
    }  

    export function compareStrings2(a: string, b: string) {
        return a.localeCompare(b);
    }  