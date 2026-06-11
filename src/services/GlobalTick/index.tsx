import { interval, share } from 'rxjs';

export const globalTick$ = interval(10).pipe(share());
