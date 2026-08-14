import {afterNextRender, Component, computed, effect, EffectRef, inject, Injector, signal} from '@angular/core';
import {CoursesService} from "../services/courses.service";
import {Course, sortCoursesBySeqNo} from "../models/course.model";
import {MatTab, MatTabGroup} from "@angular/material/tabs";
import {CoursesCardListComponent} from "../courses-card-list/courses-card-list.component";
import {MatDialog} from "@angular/material/dialog";
import {MessagesService} from "../messages/messages.service";
import {catchError, from, throwError} from "rxjs";
import {toObservable, toSignal, outputToObservable, outputFromObservable} from "@angular/core/rxjs-interop";

type Counter ={
    value: number
};
@Component({
    selector: 'home',
    imports: [
        MatTabGroup,
        MatTab,
        CoursesCardListComponent
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {

   // counter =0;
    counter =signal(0);
  
    /* type
    counter = signal<Counter>({
        value: 100
    }) */

    arrayValues = signal<number[]>([1,2,3]);


    tenXCounter = computed( () => {
        const val = this.counter();

        return val * 10;
    })  

    hundredXCounter = computed( () => {
        const val = this.tenXCounter();

        return val * 10;
    })
    
    //injector
    injector = inject(Injector);
    effectRef: EffectRef | null =  null;

    constructor() {
       /* effect(() => {
            console.log(`counter value: ${this.counter()}`);
        })*/
        afterNextRender( ()  => {
           effect(() => {
            console.log(`counter value: ${this.counter()}`);
        }
        , {
            injector: this.injector
        })
         })

        effect(() => {
            console.log(`counter value: ${this.counter()}`);
        })   

        //* effectRef */

        this.effectRef = effect((cleanup) => {
            console.log(`counter value: ${this.counter()}`);
        })

         this.effectRef = effect((onCleanup) => {

            const counter = this.counter(); //variable to use inside a timeout
            const timeout = setTimeout( () => {
              console.log(`counter value inside timeout: ${counter}`);

            }, 1000)

            onCleanup(() => {
                console.log(`Calling clean up`);
                clearTimeout(timeout);
            })
        })

    }

    increment() {
       // this.counter++;
      // this.counter.set(this.counter() + 1);
      
      // not correct this.counter.set({ value: this.counter().value + 1 });
      this.counter.update( val => val + 1 ); 
      
      // update a type
      /*this.counter.update(counter =>
      ({
         ...counter,
         value: counter.value + 1
      })
      )  */
    }

    append() {

        // update an array
        this.arrayValues.update(values => ([
            ...values,
            values[values.length - 1] + 1
        ]))
    }

    cleanup(){
        this.effectRef?.destroy();
    }
}
