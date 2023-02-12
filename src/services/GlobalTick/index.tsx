import { interval, share, Subject } from 'rxjs';

export const globalTick$ = interval(10).pipe(share());
