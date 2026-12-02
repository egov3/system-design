import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import {
  DropdownSelect,
  type IDropdownSelectItem,
} from "../../../../baseComponents/DropdownSelect";
import { InputField } from "../../../../baseComponents/InputField";
import { Modal } from "../../../../baseComponents/Modal";
import styles from "./GAZ01GasEquipmentModal.module.css";

export interface IGAZ01GasEquipmentValues {
  equipment: string;
  type: string;
  quantity: string;
  gasConsumption: string;
}

export interface IGAZ01GasEquipmentModalProps extends ILangProps {
  equipmentOptions: IDropdownSelectItem[];
  typeOptions: IDropdownSelectItem[];
  values: IGAZ01GasEquipmentValues;
  onChange: (field: keyof IGAZ01GasEquipmentValues, value: string) => void;
  isAddDisabled: boolean;
  onAdd: () => void;
  onClose: () => void;
}

const langDic = i18n.GAZ01GasEquipmentModal;

export const GAZ01GasEquipmentModal = ({
  lang,
  equipmentOptions,
  typeOptions,
  values,
  onChange,
  isAddDisabled,
  onAdd,
  onClose,
}: IGAZ01GasEquipmentModalProps) => (
  <Modal
    lang={lang}
    variant="small"
    isOpen={true}
    setIsOpen={onClose}
    isContentScroll={false}
    header={{ title: langDic.title[lang], isClosable: true }}
    footerButtons={[
      {
        text: langDic.add[lang],
        isDisabled: isAddDisabled,
        dataTestid: "GAZ01GasEquipmentModal_ADD_BTN",
        onClick: onAdd,
      },
    ]}
  >
    <div className={styles.fields} data-testid="GAZ01GasEquipmentModal_FIELDS">
      <DropdownSelect
        lang={lang}
        name="GAZ01GasEquipment"
        labelText={langDic.equipment[lang]}
        options={equipmentOptions}
        selectedOption={values.equipment}
        setSelectedOption={(value) => {
          onChange("equipment", value);
        }}
      />
      <DropdownSelect
        lang={lang}
        name="GAZ01GasEquipmentType"
        labelText={langDic.type[lang]}
        options={typeOptions}
        selectedOption={values.type}
        setSelectedOption={(value) => {
          onChange("type", value);
        }}
        disabled={!typeOptions.length}
      />
      <InputField
        id="GAZ01GasEquipmentQuantity"
        type="text"
        inputMode="numeric"
        labelText={langDic.quantity[lang]}
        aria-label={langDic.quantity[lang]}
        value={values.quantity}
        onChange={(event) => {
          onChange("quantity", event.target.value);
        }}
        data-testid="GAZ01GasEquipmentModal_INPUT_QUANTITY"
      />
      <InputField
        id="GAZ01GasEquipmentGasConsumption"
        type="text"
        inputMode="decimal"
        labelText={langDic.gasConsumption[lang]}
        aria-label={langDic.gasConsumption[lang]}
        value={values.gasConsumption}
        onChange={(event) => {
          onChange("gasConsumption", event.target.value);
        }}
        data-testid="GAZ01GasEquipmentModal_INPUT_GAS_CONSUMPTION"
      />
    </div>
  </Modal>
);
