import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  cookLayoutSideBarComponent,
  cookLayoutContentComponent,
} from './components';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'cook-layout',
  imports: [cookLayoutSideBarComponent, cookLayoutContentComponent],
  templateUrl: './cook-layout.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class cookLayoutComponent {}

export default cookLayoutComponent;

