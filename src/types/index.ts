export interface Configuration {
  uuid: string;
  partUuid: string;
  endUnitSerialNo: string | null;
  children?: Configuration[];
}

export interface Part {
  uuid: string;
  name: string;
  version: string | null;
  status: string;
  unit: string;
}

export interface ConfigurationWithPart extends Configuration {
  part?: Part;
}

export interface PartStatus {
  partUuid: string;
  currentStatus: string;
  allowableStatuses: string[];
}