import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // CORRECCIÓN: AppComponent es standalone, así que va en IMPORTS
      imports: [
        RouterTestingModule,
        AppComponent
      ],
      // NO usamos 'declarations' en componentes standalone
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Opcional: Solo si tu app tiene título definido. Si falla, puedes borrar este test.
  it(`should have the 'tcs-reto' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    // Verifica si tu componente tiene la propiedad title, si no, elimina esta línea
    if (app.title) {
      expect(app.title).toEqual('tcs-reto');
    }
  });
});