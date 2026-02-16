import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'cook-layout-content',
  imports: [RouterOutlet],
  templateUrl: './cook-layout-content.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class cookLayoutContentComponent {}

export default cookLayoutContentComponent;

