
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customJSON',
})
export class CustomJSONPipe implements PipeTransform {
  transform(value: { name: string; age: number }[]): string {
    let result = '';

    for (let i = 0; i < value.length; i++) {
      result += Object.entries(value[i])
        .map(([key, val]) => `${key} : ${val}`)
    }

    return result;
  }
}
