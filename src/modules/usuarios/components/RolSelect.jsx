import { ROLES, ROL_LABEL } from '@/modules/auth/utils/usuario.rules.js'
import { OpcionSelect } from '@/components/common/OpcionSelect.jsx'

export function RolSelect({ id, value, onChange, disabled }) {
  return (
    <OpcionSelect
      id={id}
      value={value}
      onChange={onChange}
      disabled={disabled}
      opciones={Object.values(ROLES).map((r) => ({ value: r, label: ROL_LABEL[r] }))}
    />
  )
}
