import { Component } from '@angular/core';
import { LocalImageComponent } from './local/local.component';
import { RemoteImageComponent } from './remote-image/remote-image.component';
import { LocalAndRemoteImageComponent } from './local-and-remote-image/local-and-remote-image.component';

@Component({
  selector: 'app-root',
  imports: [LocalImageComponent, RemoteImageComponent, LocalAndRemoteImageComponent],
  template: `
<local-use/>

<remote-image-use/>

<local-and-remote-image/>
`,
  providers: []
})
export class AppComponent {
  images = ["2.webp", "3.webp", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"]
}
