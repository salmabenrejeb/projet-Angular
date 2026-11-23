import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceCard } from './conference-card';

describe('ConferenceCard', () => {
  let component: ConferenceCard;
  let fixture: ComponentFixture<ConferenceCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
