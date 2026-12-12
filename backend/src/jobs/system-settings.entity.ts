// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('system_settings')
export class SystemSettings {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  key: string;

  @Column({ type: 'text' })
  value: string;
}
