import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColorsBlock } from './colors-block';

describe('ColorsBlock', () => {
  let component: ColorsBlock;
  let fixture: ComponentFixture<ColorsBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorsBlock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColorsBlock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
